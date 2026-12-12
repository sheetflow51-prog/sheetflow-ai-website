/**
 * Campaign tags, remembered for one visit (2026-12-12).
 *
 * ## The gap this closes
 *
 * The /book form copies the `utm_*` tags from its own address into the lead.
 * That only works when the visitor lands on /book directly. A visitor who
 * arrives from a Reel on the homepage, reads two service pages and then books
 * reached /book with no tags, so the lead recorded no source.
 *
 * ## What is kept, where, and for how long
 *
 * Only the five `utm_*` tags and the path of the page the visitor landed on,
 * in `sessionStorage`: one tab, cleared when it closes. Nothing identifies the
 * visitor, nothing is sent anywhere from here, and nothing survives the visit,
 * so this is the same "which page or link brought you here" the /book notice
 * already describes, carried across pages instead of read from one address.
 * Remembering a source across visits (first-touch over days) would need
 * `localStorage` and a privacy-notice change, which is the founder's decision.
 *
 * `first` is set once per visit; `last` is overwritten whenever the visitor
 * arrives on another tagged link in the same tab.
 */

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
export type UtmKey = (typeof UTM_KEYS)[number];
export type CampaignTags = Partial<Record<UtmKey, string>> & { landing?: string };

const FIRST = 'sf_campaign_first';
const LAST = 'sf_campaign_last';
/** Same cap the server applies to a tag; anything longer is not a campaign tag. */
const MAX_LEN = 200;

/** The `utm_*` tags in a query string, trimmed and capped. Empty when none. */
export function tagsFromSearch(search: string): Partial<Record<UtmKey, string>> {
  const params = new URLSearchParams(search);
  const tags: Partial<Record<UtmKey, string>> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) tags[key] = value.slice(0, MAX_LEN);
  }
  return tags;
}

function storage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage;
  } catch {
    // Storage blocked (privacy mode, sandboxed frame): attribution falls back
    // to the page's own address, exactly as before.
    return null;
  }
}

/** Call once per page load: stores this address's tags if it has any. */
export function rememberCampaign(search: string, pathname: string): void {
  const tags = tagsFromSearch(search);
  if (Object.keys(tags).length === 0) return;
  const store = storage();
  if (!store) return;
  const record = JSON.stringify({ ...tags, landing: pathname });
  try {
    if (!store.getItem(FIRST)) store.setItem(FIRST, record);
    store.setItem(LAST, record);
  } catch {
    /* quota or blocked: nothing to do */
  }
}

/** The raw stored record (a string, so it is a stable snapshot for React). */
export function storedCampaignRaw(which: 'first' | 'last' = 'last'): string {
  try {
    return storage()?.getItem(which === 'first' ? FIRST : LAST) ?? '';
  } catch {
    return '';
  }
}

/** Parses a stored record, keeping only known keys with string values. */
export function parseCampaign(raw: string): CampaignTags {
  if (!raw) return {};
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    const out: CampaignTags = {};
    for (const key of [...UTM_KEYS, 'landing'] as const) {
      const v = data[key];
      if (typeof v === 'string' && v) out[key] = v.slice(0, MAX_LEN);
    }
    return out;
  } catch {
    return {};
  }
}
