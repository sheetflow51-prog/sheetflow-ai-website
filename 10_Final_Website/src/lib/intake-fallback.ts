import { createSign } from 'node:crypto';

/**
 * The enquiry fallback store (2026-12-13).
 *
 * ## Why it exists
 *
 * `/api/intake` forwards every lead to SF-I1 (n8n), which runs on the
 * founder's laptop behind a tunnel. While the laptop sleeps, or the workflow is
 * unpublished, the forward fails, and until now the lead was only logged as a
 * miss: the visitor still reached the booking page, but if they did not book,
 * their enquiry was gone.
 *
 * When the forward fails, this module appends the same envelope to a separate
 * tab (`Intake_Fallback` by default) of the existing Google Sheets CRM, through
 * a Google service account. That is the store the leads go to anyway, so no
 * new database, recipient or cost is added, and the /book notice ("our own
 * booking records") already covers it.
 *
 * ## Configuration (server-side only; inert until both are set)
 *
 *   SF_FALLBACK_SA_JSON_B64   base64 of the service account's JSON key file
 *   SF_FALLBACK_SHEET_ID      the CRM spreadsheet id
 *   SF_FALLBACK_TAB           optional, default "Intake_Fallback"
 *
 * The service account must have edit access to the spreadsheet, and the tab
 * must exist. Each row is: received_at | lead_id | status | envelope_json.
 * `status` starts as `pending_replay`; SF-I1 (or the founder) replays the row
 * into Inbound_Leads and marks it done. The lead id is the same one SF-I1 uses,
 * so a replay deduplicates against a forward that did land late.
 *
 * ## Rules
 *
 * Never throws and never logs: like `forwardToIntake`, it returns an outcome
 * and the caller writes the one log line. Nothing personal is ever logged. The
 * key never leaves this server, and a malformed configuration is treated as
 * "not configured" rather than as an error.
 */

export const DEFAULT_FALLBACK_TAB = 'Intake_Fallback';
export const FALLBACK_SCOPE = 'https://www.googleapis.com/auth/spreadsheets';
export const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const SHEETS_API = 'https://sheets.googleapis.com/v4/spreadsheets';

export type FallbackTarget = {
  clientEmail: string;
  privateKey: string;
  sheetId: string;
  tab: string;
};

export type FallbackResult = { ok: boolean; outcome: string };

export type FallbackOptions = {
  fetch?: typeof fetch;
  /** Per request (token, then append). */
  timeoutMs: number;
  now?: () => Date;
};

/** Reads the fallback target; null when anything is missing or malformed. */
export function readFallbackTarget(env: Record<string, string | undefined>): FallbackTarget | null {
  const b64 = env.SF_FALLBACK_SA_JSON_B64?.trim() ?? '';
  const sheetId = env.SF_FALLBACK_SHEET_ID?.trim() ?? '';
  const tab = env.SF_FALLBACK_TAB?.trim() || DEFAULT_FALLBACK_TAB;
  if (!b64 || !/^[A-Za-z0-9_-]{20,120}$/.test(sheetId)) return null;
  if (!/^[A-Za-z0-9_ -]{1,60}$/.test(tab)) return null;
  let key: unknown;
  try {
    key = JSON.parse(Buffer.from(b64, 'base64').toString('utf8'));
  } catch {
    return null;
  }
  if (!key || typeof key !== 'object') return null;
  const { client_email: clientEmail, private_key: privateKey } = key as Record<string, unknown>;
  if (typeof clientEmail !== 'string' || !/^[^@\s]+@[^@\s]+\.iam\.gserviceaccount\.com$/.test(clientEmail)) {
    return null;
  }
  if (typeof privateKey !== 'string' || !privateKey.includes('-----BEGIN PRIVATE KEY-----')) return null;
  return { clientEmail, privateKey, sheetId, tab };
}

function base64url(input: string | Buffer): string {
  return Buffer.from(input).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
}

/** A signed JWT assertion for the OAuth 2.0 service-account flow (RS256). */
export function buildAssertion(target: FallbackTarget, nowMs: number): string {
  const iat = Math.floor(nowMs / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = base64url(
    JSON.stringify({ iss: target.clientEmail, scope: FALLBACK_SCOPE, aud: GOOGLE_TOKEN_URL, iat, exp: iat + 3600 }),
  );
  const signer = createSign('RSA-SHA256');
  signer.update(`${header}.${claims}`);
  return `${header}.${claims}.${base64url(signer.sign(target.privateKey))}`;
}

/** Access tokens are reused across invocations of a warm function until a minute before expiry. */
let cachedToken: { email: string; token: string; expiresAtMs: number } | null = null;

/** For tests. */
export function clearFallbackTokenCache(): void {
  cachedToken = null;
}

async function accessToken(
  target: FallbackTarget,
  doFetch: typeof fetch,
  timeoutMs: number,
  nowMs: number,
): Promise<{ token: string } | { outcome: string }> {
  if (cachedToken && cachedToken.email === target.clientEmail && cachedToken.expiresAtMs - 60_000 > nowMs) {
    return { token: cachedToken.token };
  }
  let res: Response;
  try {
    res = await doFetch(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: buildAssertion(target, nowMs),
      }).toString(),
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    return { outcome: isTimeout(error) ? 'fallback_auth_timeout' : 'fallback_auth_unreachable' };
  }
  if (!res.ok) return { outcome: `fallback_auth_${res.status}` };
  try {
    const data = (await res.json()) as { access_token?: unknown; expires_in?: unknown };
    if (typeof data.access_token !== 'string' || !data.access_token) return { outcome: 'fallback_auth_invalid' };
    const ttl = typeof data.expires_in === 'number' ? data.expires_in : 3600;
    cachedToken = { email: target.clientEmail, token: data.access_token, expiresAtMs: nowMs + ttl * 1000 };
    return { token: data.access_token };
  } catch {
    return { outcome: 'fallback_auth_invalid' };
  }
}

function isTimeout(error: unknown): boolean {
  return error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError');
}

/** Appends one envelope as a row. Never throws. */
export async function storeInFallback(
  target: FallbackTarget,
  envelope: { leadId: string | null; occurredAt: string },
  options: FallbackOptions,
): Promise<FallbackResult> {
  const doFetch = options.fetch ?? fetch;
  const nowMs = (options.now ?? (() => new Date()))().getTime();
  const auth = await accessToken(target, doFetch, options.timeoutMs, nowMs);
  if ('outcome' in auth) return { ok: false, outcome: auth.outcome };

  let body: string;
  try {
    body = JSON.stringify({
      values: [[envelope.occurredAt, envelope.leadId ?? '', 'pending_replay', JSON.stringify(envelope)]],
    });
  } catch {
    return { ok: false, outcome: 'fallback_unserialisable' };
  }
  const range = encodeURIComponent(`${target.tab}!A:D`);
  const url =
    `${SHEETS_API}/${encodeURIComponent(target.sheetId)}/values/${range}:append` +
    '?valueInputOption=RAW&insertDataOption=INSERT_ROWS';
  try {
    const res = await doFetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${auth.token}` },
      body,
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(options.timeoutMs),
    });
    if (res.status === 401) cachedToken = null;
    return res.ok ? { ok: true, outcome: 'fallback_stored' } : { ok: false, outcome: `fallback_upstream_${res.status}` };
  } catch (error) {
    return { ok: false, outcome: isTimeout(error) ? 'fallback_timeout' : 'fallback_unreachable' };
  }
}
