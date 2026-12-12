import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Chapter } from '@/components/vos';
import { beat } from '@/content/narrative';

/**
 * "Same business. Two completely different ways of working." (2026-12-12)
 *
 * ## The idea
 *
 * One desk, shown twice. In the old way, the same nine pieces of work lie
 * scattered, tilted and overlapping: three copies of a lead sheet, a chat
 * nobody answered, a sticky note, a stale CRM, a presentation started again
 * from scratch. Switch to the SheetFlow way and **the same pieces** move into
 * place around one system, change into their organised form, and get joined up.
 * The visitor watches the mess reorganise instead of reading about it.
 *
 * ## Why this layout (scored in SHEETFLOW_VISUAL_TRANSFORMATION_CONCEPT.md)
 *
 * Six layouts were scored with the GyanGanga/SVPI voting method. A drag slider
 * needs pointer JavaScript and hides half the story on phones; a pinned
 * scroll-scene needs scroll listeners, which this codebase removed for speed;
 * a two-column table is a paragraph in disguise. A two-state switch over one
 * stage keeps both states one tap apart, works with the keyboard, and needs no
 * JavaScript at all.
 *
 * ## How it works with no JavaScript
 *
 * Two radio inputs precede the stage. Each card sits at its organised position;
 * the old way is a per-card `transform` (offset in container units, tilt,
 * scale) and the switch removes it. Only `transform` and `opacity` change, so
 * the move stays on the compositor. With reduced motion the switch is instant.
 *
 * The stage is decoration (`aria-hidden`); the list under it says the same
 * thing in words. Nothing here is a measured result: the label says it is an
 * illustration, and every pair describes how work is organised, never a speed,
 * a saving or an outcome.
 */

type Pos = { x: number; y: number; w: number; h: number };
type Mess = { dx: number; dy: number; r: number; s: number };

interface Piece {
  key: string;
  /** Organised position, % of the stage: desktop, then phone. */
  at: Pos;
  atM: Pos;
  /** The old way, as an offset from the organised position. */
  mess: Mess;
  messM: Mess;
  old: { title: string; lines: string[]; tone?: 'note' | 'chat' | 'sheet' | 'tabs' };
  now: { title: string; lines: string[]; tone?: 'alert' | 'ok'; bars?: boolean };
}

const PIECES: Piece[] = [
  {
    key: 'data',
    at: { x: 3, y: 5, w: 30, h: 40 },
    atM: { x: 4, y: 18, w: 45, h: 18.5 },
    mess: { dx: 4, dy: 5, r: -7, s: 0.9 },
    messM: { dx: 6, dy: 4, r: -6, s: 0.94 },
    old: {
      title: 'leads_FINAL_v3.xlsx',
      lines: ['leads_final.xlsx', 'leads_final_v2 (1).xlsx', 'Which one is current?'],
      tone: 'sheet',
    },
    now: {
      title: 'One lead database',
      lines: ['Website enquiry · New', 'WhatsApp · Qualified', 'Referral · Booked'],
    },
  },
  {
    key: 'chat',
    at: { x: 67, y: 5, w: 30, h: 40 },
    atM: { x: 51, y: 18, w: 45, h: 18.5 },
    mess: { dx: -12, dy: 5, r: 5, s: 0.9 },
    messM: { dx: -8, dy: 6, r: 5, s: 0.94 },
    old: {
      title: 'Chat · 214 unread',
      lines: ['Did anyone reply to this lead?', 'Which number was it?', 'I’ll check tomorrow.'],
      tone: 'chat',
    },
    now: {
      title: 'Follow-ups',
      lines: ['First reply · your wording ✓', 'Day 3 reminder · scheduled', 'Day 7 check-in · scheduled'],
    },
  },
  {
    key: 'note',
    at: { x: 67, y: 52, w: 30, h: 20 },
    atM: { x: 4, y: 38.5, w: 45, h: 18.5 },
    mess: { dx: -22, dy: 16, r: -9, s: 0.85 },
    messM: { dx: 10, dy: -4, r: -9, s: 0.92 },
    old: { title: 'Call him back??', lines: ['Which enquiry was this?'], tone: 'note' },
    now: { title: 'Ready for your call', lines: ['Serious enquiry, with full context'], tone: 'alert' },
  },
  {
    key: 'crm',
    at: { x: 3, y: 52, w: 30, h: 20 },
    atM: { x: 51, y: 38.5, w: 45, h: 18.5 },
    mess: { dx: 12, dy: -10, r: 6, s: 0.95 },
    messM: { dx: -6, dy: 3, r: 6, s: 0.94 },
    old: { title: 'CRM · last updated ?', lines: ['Copy details from the sheet…'] },
    now: { title: 'CRM, up to date', lines: ['Updated as things happen'], tone: 'ok' },
  },
  {
    key: 'deck',
    at: { x: 3, y: 76, w: 30, h: 19 },
    atM: { x: 4, y: 59, w: 45, h: 18.5 },
    mess: { dx: 7, dy: -5.5, r: -4, s: 1 },
    messM: { dx: 8, dy: -3, r: -4, s: 0.95 },
    old: { title: 'Untitled presentation (7)', lines: ['Starting from scratch, again'] },
    now: { title: 'Proposal, in your brand', lines: ['Details filled in for you'] },
  },
  {
    key: 'content',
    at: { x: 37, y: 74, w: 26, h: 21 },
    atM: { x: 51, y: 59, w: 45, h: 18.5 },
    mess: { dx: 28, dy: -22, r: -8, s: 0.9 },
    messM: { dx: -10, dy: 5, r: 7, s: 0.93 },
    old: { title: 'Post something this week?', lines: ['Blank caption'] },
    now: { title: 'Content calendar', lines: ['Mon Reel · Wed Short · Fri Post'] },
  },
  {
    key: 'tabs',
    at: { x: 37, y: 5, w: 26, h: 21 },
    atM: { x: 4, y: 79.5, w: 45, h: 18.5 },
    mess: { dx: -5, dy: 2.5, r: 7, s: 0.9 },
    messM: { dx: 5, dy: -6, r: 4, s: 0.95 },
    old: { title: '23 tabs open', lines: ['Sheet · Mail · Chat · CRM · Slides'], tone: 'tabs' },
    now: { title: 'One dashboard', lines: ['Enquiries · Bookings · Posts'], bars: true },
  },
  {
    key: 'inbox',
    at: { x: 67, y: 76, w: 30, h: 19 },
    atM: { x: 51, y: 79.5, w: 45, h: 18.5 },
    mess: { dx: -42, dy: -15.5, r: 6, s: 0.95 },
    messM: { dx: -9, dy: -4, r: -6, s: 0.93 },
    old: { title: 'Form submission (unread)', lines: ['Sent 3 days ago'] },
    now: { title: 'New enquiry saved', lines: ['Came from your Instagram Reel'], tone: 'ok' },
  },
];

/**
 * Connectors for the organised state, in a 160 × 90 viewBox (% × 1.6, % × 0.9).
 * Elbow lines from the hub's edges to each piece's near edge, like a system
 * diagram, instead of diagonals that disappear behind the cards.
 */
const HUB = { x: 38, y: 31, w: 24, h: 38 };
const LINKS = PIECES.map((p) => {
  const X = (v: number) => (v * 1.6).toFixed(1);
  const Y = (v: number) => (v * 0.9).toFixed(1);
  const cy = p.at.y + p.at.h / 2;
  if (p.at.x + p.at.w <= HUB.x) {
    const bus = (HUB.x + p.at.x + p.at.w) / 2;
    return `M${X(HUB.x)} ${Y(50)} H${X(bus)} V${Y(cy)} H${X(p.at.x + p.at.w)}`;
  }
  if (p.at.x >= HUB.x + HUB.w) {
    const bus = (HUB.x + HUB.w + p.at.x) / 2;
    return `M${X(HUB.x + HUB.w)} ${Y(50)} H${X(bus)} V${Y(cy)} H${X(p.at.x)}`;
  }
  return p.at.y < HUB.y
    ? `M${X(50)} ${Y(HUB.y)} V${Y(p.at.y + p.at.h)}`
    : `M${X(50)} ${Y(HUB.y + HUB.h)} V${Y(p.at.y)}`;
});

const PAIRS: [string, string][] = [
  ['Separate Excel files', 'Organised business data'],
  ['Typing in every lead by hand', 'Leads saved automatically'],
  ['Remembering who to follow up', 'A follow-up schedule that runs itself'],
  ['Presentations rebuilt from scratch', 'Reusable presentations in your brand'],
  ['Tools that don’t talk to each other', 'Connected workflows'],
  ['Content posted when there is time', 'A content plan and calendar'],
  ['Reports put together by hand', 'A dashboard built around your business'],
  ['The same message for everyone', 'Customer journeys that fit each enquiry'],
  ['Repeating admin every day', 'Routine steps handled by the system'],
  ['Not knowing what is working', 'Business activity you can see'],
];

function vars(p: Piece): React.CSSProperties {
  return {
    '--x': `${p.at.x}%`,
    '--y': `${p.at.y}%`,
    '--w': `${p.at.w}%`,
    '--h': `${p.at.h}%`,
    '--mx': `${p.atM.x}%`,
    '--my': `${p.atM.y}%`,
    '--mw': `${p.atM.w}%`,
    '--mh': `${p.atM.h}%`,
    '--dx': p.mess.dx,
    '--dy': p.mess.dy,
    '--r': `${p.mess.r}deg`,
    '--s': p.mess.s,
    '--mdx': p.messM.dx,
    '--mdy': p.messM.dy,
    '--mr': `${p.messM.r}deg`,
    '--ms': p.messM.s,
  } as React.CSSProperties;
}

export function CompareWays() {
  const { mark, tier, tone, grid } = beat('shift');

  return (
    <Chapter
      id="shift"
      mark={mark}
      tier={tier}
      tone={tone}
      grid={grid}
      kicker="The old way vs the SheetFlow way"
      title={
        <>
          Same business.{' '}
          <span className="text-ink-300">Two completely different ways of working.</span>
        </>
      }
      description="Your tools are not the problem. The gaps between them are. Switch between the two and watch the same work reorganise."
    >
      <div className="cw chapter-stage">
        <input
          id="cw-old"
          type="radio"
          name="cw-way"
          className="cw-radio cw-radio--old sr-only"
          defaultChecked
        />
        <input id="cw-new" type="radio" name="cw-way" className="cw-radio cw-radio--new sr-only" />

        <div className="cw-switch" role="group" aria-label="Choose a way of working">
          <label htmlFor="cw-old" className="cw-opt cw-opt--old">
            The old way
          </label>
          <label htmlFor="cw-new" className="cw-opt cw-opt--new">
            The SheetFlow way
          </label>
        </div>

        <div className="cw-stage" aria-hidden="true">
          <span className="cw-stage-tag">Illustration</span>
          <svg className="cw-links" viewBox="0 0 160 90" preserveAspectRatio="none" focusable="false">
            {LINKS.map((d) => (
              <path key={d} d={d} />
            ))}
          </svg>

          <div className="cw-hub">
            <div className="cw-face cw-face--old">
              <span className="cw-hub-title">You</span>
              <span className="cw-hub-sub">copy · check · chase · repeat</span>
            </div>
            <div className="cw-face cw-face--new">
              <span className="cw-hub-title">Your growth system</span>
              <span className="cw-hub-sub">remembers · organises · follows up</span>
            </div>
          </div>

          {PIECES.map((p) => (
            <div key={p.key} className="cw-card" style={vars(p)}>
              <div className={`cw-face cw-face--old cw-tone-${p.old.tone ?? 'plain'}`}>
                <span className="cw-card-title">{p.old.title}</span>
                {p.old.lines.map((l, i) => (
                  <span key={l} className={i > 0 ? 'cw-line cw-more' : 'cw-line'}>
                    {l}
                  </span>
                ))}
              </div>
              <div className={`cw-face cw-face--new cw-tone-${p.now.tone ?? 'plain'}`}>
                <span className="cw-card-title">{p.now.title}</span>
                {p.now.lines.map((l, i) => (
                  <span key={l} className={i > 0 ? 'cw-line cw-more' : 'cw-line'}>
                    {l}
                  </span>
                ))}
                {p.now.bars && (
                  <span className="cw-bars">
                    <i style={{ '--b': 0.55 } as React.CSSProperties} />
                    <i style={{ '--b': 0.8 } as React.CSSProperties} />
                    <i style={{ '--b': 0.4 } as React.CSSProperties} />
                    <i style={{ '--b': 0.95 } as React.CSSProperties} />
                    <i style={{ '--b': 0.7 } as React.CSSProperties} />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="cw-cap cw-cap--old">“Why am I doing the same work again and again?”</p>
        <p className="cw-cap cw-cap--new">
          The system remembers, organises and follows up. You make the decisions.
        </p>
      </div>

      <ul className="cw-pairs" aria-label="The old way compared with the SheetFlow way">
        {PAIRS.map(([before, after]) => (
          <li key={before} className="cw-pair">
            <span className="cw-pair-old">
              <span className="sr-only">The old way: </span>
              {before}
            </span>
            <ArrowRight className="cw-pair-arrow" aria-hidden="true" strokeWidth={2} />
            <span className="cw-pair-new">
              <span className="sr-only">The SheetFlow way: </span>
              {after}
            </span>
          </li>
        ))}
      </ul>

      <div className="cw-close">
        <p className="cw-close-line">
          Stop managing disconnected tools.{' '}
          <span className="text-accent-gradient">Start running a connected business.</span>
        </p>
        <p className="cw-close-note">
          Every system is designed around how your business already works. It takes the repetition
          off your plate; you still make the decisions.
        </p>
        <div className="cw-close-ctas">
          <Button variant="primary" size="lg" href="/book">
            Book your free 20-minute session
          </Button>
          <Button variant="secondary" size="lg" href="/services/growth-systems">
            See how a growth system works
          </Button>
        </div>
      </div>
    </Chapter>
  );
}
