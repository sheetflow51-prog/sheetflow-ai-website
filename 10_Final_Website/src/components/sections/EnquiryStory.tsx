'use client';

import { useEffect, useRef } from 'react';
import { Chapter } from '@/components/vos';
import { beat } from '@/content/narrative';
import { ensureGsapRegistered } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/utils';

/**
 * How it works: one enquiry's night (2026-12-13).
 *
 * Replaced `WorkflowPipeline`, whose five stages were grey skeleton mock-ups
 * ("Illustrative — drawn from published copy") and whose copy claimed things
 * that are not live ("An assistant answers on WhatsApp in seconds", "<60s").
 *
 * ## The scene
 *
 * A pinned stage, scrubbed by the reader's scroll through ONE GSAP timeline on
 * the site's existing scroll system (Lenis → ScrollTrigger via GsapProvider;
 * no new dependency, no second scroll controller). Four beats:
 *   1. Night. Enquiry characters arrive from four channels; one reaches the
 *      owner's phone while he sleeps.
 *   2. Without a system it waits, greys out and drifts away.
 *   3. With SheetFlow the line catches it and saves it into a CRM. The CRM
 *      panel is a REAL screen (the redacted healthcare CRM from /work, seeded
 *      demo data), labelled as such.
 *   4. Morning. It lands in a calendar slot; the owner wakes to a booked call.
 *
 * Characters are hand-drawn SVG (see IMPLEMENTATION_DECISIONS.md): no image
 * model, no licence question, recoloured by channel.
 *
 * ## Without motion
 *
 * The server markup IS the finished storyboard: the stage in its final
 * (morning) state and the four beats as an ordered list. Reduced motion, no
 * JavaScript and a failed GSAP load all get that. Only when motion is allowed
 * does the component add `es-live`, set the opening state and pin the stage.
 * Hidden beats use GSAP `autoAlpha` (visibility), so assistive tech and axe
 * never meet a half-transparent caption.
 */

const BEATS = [
  { id: 'arrive', time: '11:42 pm', text: 'A customer messages you about your service. You are asleep.' },
  { id: 'lost', time: '8:15 am', text: 'Without a system it waits. By morning, they have asked someone else.' },
  { id: 'saved', time: '11:42 pm', text: 'With SheetFlow, the enquiry is saved the moment it arrives, with where it came from.' },
  { id: 'booked', time: '8:15 am', text: 'A follow-up goes out on time and they pick a slot. You wake up to a booked call.' },
] as const;

const CHANNELS = [
  { id: 'wa', label: 'WhatsApp', fill: '#25D366', shade: '#128C4A', x: 1010, y: 150 },
  { id: 'web', label: 'Website form', fill: '#3B82F6', shade: '#1D4ED8', x: 1080, y: 300 },
  { id: 'ig', label: 'Instagram', fill: '#E1306C', shade: '#9D174D', x: 990, y: 440 },
  { id: 'call', label: 'Missed call', fill: '#F59E0B', shade: '#B45309', x: 1090, y: 540 },
] as const;

/** Where the protagonist goes, relative to its start (1010, 150). */
const PHONE = { x: 372 - 1010, y: 440 - 150 }; // the phone on the desk
const ROW = { x: 816 - 1010, y: 153 - 150 }; // the highlighted CRM row
const SLOT = { x: 916 - 1010, y: 493 - 150 }; // Tuesday 11:00 in the calendar
/** The other three characters are saved into the same row (absolute target). */
const ROW_ABS = { x: 816, y: 153 };
const REST = CHANNELS.filter((c) => c.id !== 'wa');

/** One enquiry character: a speech capsule with a face. */
function Enquiry({ id, label, fill, shade }: { id: string; label: string; fill: string; shade: string }) {
  return (
    <g className={`es-enq es-enq--${id}`} data-id={id}>
      <g className="es-enq-bob">
        <text className="es-enq-label" x="0" y="-50" textAnchor="middle">
          {label}
        </text>
        <path d="M-24 34 L-34 52 L-8 36 Z" fill={shade} />
        <rect x="-58" y="-36" width="116" height="72" rx="26" fill={fill} />
        <rect x="-58" y="-36" width="116" height="72" rx="26" className="es-enq-grey" />
        <ellipse cx="-30" cy="-22" rx="20" ry="7" fill="#fff" opacity="0.25" />
        <g className="es-eyes-open">
          <ellipse cx="-17" cy="-2" rx="7" ry="9" fill="#fff" />
          <ellipse cx="17" cy="-2" rx="7" ry="9" fill="#fff" />
          <circle cx="-15" cy="0" r="4" fill="#0f1117" />
          <circle cx="19" cy="0" r="4" fill="#0f1117" />
          <path d="M-8 16 Q0 22 8 16" stroke="#0f1117" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
        <g className="es-eyes-sad" opacity="0">
          <path d="M-25 2 Q-17 -4 -9 2" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M9 2 Q17 -4 25 2" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M-8 20 Q0 14 8 20" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

function Stage() {
  return (
    <svg className="es-svg" viewBox="0 0 1200 640" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="es-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1026" />
          <stop offset="1" stopColor="#18224a" />
        </linearGradient>
        <linearGradient id="es-day" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4e0" />
          <stop offset="1" stopColor="#e8efff" />
        </linearGradient>
        <linearGradient id="es-flow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="0.6" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#d97706" />
        </linearGradient>
        <clipPath id="es-crm-clip">
          <rect x="0" y="28" width="420" height="234" rx="4" />
        </clipPath>
      </defs>

      {/* Sky: night under day; the timeline fades day out at the start. */}
      <rect width="1200" height="640" fill="url(#es-night)" />
      <g className="es-stars" fill="#fff">
        <circle cx="120" cy="70" r="2" opacity=".7" />
        <circle cx="300" cy="40" r="1.5" opacity=".5" />
        <circle cx="520" cy="90" r="2" opacity=".6" />
        <circle cx="760" cy="50" r="1.5" opacity=".5" />
        <circle cx="880" cy="110" r="2" opacity=".7" />
        <circle cx="1140" cy="60" r="1.5" opacity=".6" />
      </g>
      <g className="es-moon">
        <circle cx="660" cy="90" r="34" fill="#f5e9c8" />
        <circle cx="676" cy="80" r="30" fill="#18224a" opacity=".55" />
      </g>
      <rect className="es-day" width="1200" height="640" fill="url(#es-day)" />
      <g className="es-sun">
        <circle cx="660" cy="96" r="38" fill="#fbbf24" opacity=".9" />
        <circle cx="660" cy="96" r="58" fill="#fbbf24" opacity=".18" />
      </g>

      {/* Floor and desk */}
      <rect x="0" y="560" width="1200" height="80" className="es-floor" />
      <rect x="60" y="470" width="420" height="18" rx="6" className="es-desk" />
      <rect x="90" y="488" width="14" height="72" className="es-desk" />
      <rect x="436" y="488" width="14" height="72" className="es-desk" />

      {/* The owner */}
      <g className="es-owner">
        <rect x="150" y="372" width="120" height="104" rx="44" fill="#1e3a8a" />
        <rect x="196" y="352" width="28" height="26" rx="10" fill="#b9805e" />
        <circle cx="210" cy="320" r="44" fill="#c98e6b" />
        <path d="M166 312 Q170 268 214 272 Q256 274 254 316 Q244 292 214 292 Q186 292 166 312 Z" fill="#1b1b24" />
        <g className="es-owner-asleep">
          <path d="M188 324 Q196 330 204 324" stroke="#3b2418" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M218 324 Q226 330 234 324" stroke="#3b2418" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <text x="268" y="270" className="es-zz">z</text>
          <text x="288" y="246" className="es-zz es-zz--small">z</text>
        </g>
        <g className="es-owner-awake">
          <circle cx="196" cy="322" r="4.5" fill="#3b2418" />
          <circle cx="226" cy="322" r="4.5" fill="#3b2418" />
          <path d="M198 342 Q211 352 224 342" stroke="#3b2418" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* Phone on the desk */}
      <g className="es-phone">
        <rect x="350" y="404" width="44" height="72" rx="9" fill="#0f1117" />
        <rect x="355" y="412" width="34" height="54" rx="4" className="es-phone-screen" />
      </g>

      {/* Clock (beat 2) */}
      <g className="es-clock" transform="translate(560 250)">
        <circle r="46" fill="#fff" stroke="#0f1117" strokeWidth="5" />
        <line className="es-clock-hour" x1="0" y1="0" x2="0" y2="-24" stroke="#0f1117" strokeWidth="6" strokeLinecap="round" />
        <line className="es-clock-min" x1="0" y1="0" x2="0" y2="-36" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
        <circle r="5" fill="#0f1117" />
      </g>

      {/* The SheetFlow line, phone → CRM → calendar */}
      <path
        className="es-flow"
        d="M394 440 C 520 440, 540 250, 660 230 S 760 230, 760 230"
        fill="none"
        stroke="url(#es-flow)"
        strokeWidth="8"
        strokeLinecap="round"
        pathLength={1}
      />

      {/* CRM window: a real, redacted screen (seeded demo data) */}
      <g className="es-crm" transform="translate(740 96)">
        <rect x="-8" y="-8" width="436" height="284" rx="14" className="es-crm-shadow" />
        <rect width="420" height="268" rx="10" fill="#fff" stroke="#d6dbe6" />
        <circle cx="18" cy="14" r="4" fill="#f87171" />
        <circle cx="32" cy="14" r="4" fill="#fbbf24" />
        <circle cx="46" cy="14" r="4" fill="#34d399" />
        <text x="62" y="18" className="es-crm-title">Your CRM</text>
        <image
          href="/work/story/healthcare-2.webp"
          x="0"
          y="28"
          width="420"
          height="262.5"
          preserveAspectRatio="xMidYMin slice"
          clipPath="url(#es-crm-clip)"
        />
        <rect className="es-crm-row" x="16" y="46" width="120" height="22" rx="6" />
      </g>

      {/* Calendar (beat 4) */}
      <g className="es-cal" transform="translate(800 400)">
        <rect width="300" height="150" rx="14" fill="#fff" stroke="#d6dbe6" />
        <rect width="300" height="34" rx="14" fill="#2563eb" />
        <rect y="20" width="300" height="14" fill="#2563eb" />
        <text x="16" y="23" className="es-cal-title">Tuesday</text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={16 + c * 70}
              y={46 + r * 34}
              width="60"
              height="26"
              rx="6"
              className={r === 1 && c === 1 ? 'es-cal-slot es-cal-slot--booked' : 'es-cal-slot'}
            />
          )),
        )}
      </g>

      {/* Notification on waking */}
      <g className="es-note" transform="translate(120 160)">
        <rect width="250" height="64" rx="16" fill="#fff" stroke="#d6dbe6" />
        <circle cx="32" cy="32" r="14" fill="#16a34a" />
        <path d="M25 32 L30 37 L40 27" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="56" y="28" className="es-note-title">Call booked</text>
        <text x="56" y="47" className="es-note-sub">Tuesday, 11:00</text>
      </g>

      {/* The enquiries. The WhatsApp one is the protagonist. */}
      {/* Outer group = fixed position; inner group = what GSAP moves. GSAP
          reads an SVG transform attribute as absolute x/y, so the two must not
          be the same element. The protagonist's inner transform is its FINAL
          place (the booked slot), so the no-motion storyboard is truthful. */}
      {CHANNELS.map((c) => (
        <g key={c.id} transform={`translate(${c.x} ${c.y})`}>
          <g
            className="es-enq-pos"
            data-id={c.id}
            transform={c.id === 'wa' ? `translate(${SLOT.x} ${SLOT.y}) scale(0.42)` : undefined}
          >
            <Enquiry id={c.id} label={c.label} fill={c.fill} shade={c.shade} />
          </g>
        </g>
      ))}
    </svg>
  );
}

export function EnquiryStory() {
  const { mark, tier, tone, grid } = beat('how-it-works');
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || prefersReducedMotion()) return;

    const gsap = ensureGsapRegistered();
    // Live layout BEFORE the pin is measured: ScrollTrigger freezes the size
    // it sees when it is created. (A class set a frame later was measured as
    // the storyboard layout: 618px instead of one viewport.)
    node.classList.add('es-live');
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(node);
      const hero = q('.es-enq-pos[data-id="wa"]');
      const others = q('.es-enq-pos:not([data-id="wa"])');
      const caps = q('.es-cap');

      // Opening state (night). The server markup is the final (morning) state.
      gsap.set(q('.es-day, .es-sun, .es-owner-awake, .es-note, .es-cal, .es-crm, .es-clock'), { autoAlpha: 0 });
      gsap.set(q('.es-flow'), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(caps, { autoAlpha: 0, y: 16 });
      gsap.set(caps[0], { autoAlpha: 1, y: 0 });
      gsap.set(q('.es-enq-pos'), { x: 160, y: 0, scale: 1, autoAlpha: 0, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        defaults: { ease: 'sheetflow.cinematic' },
        scrollTrigger: {
          trigger: q('.es-pin')[0],
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * (window.innerWidth < 768 ? 2.4 : 3))}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Beat 1: enquiries arrive; the protagonist reaches the phone.
      tl.to(q('.es-enq-pos'), { x: 0, autoAlpha: 1, stagger: 0.25, duration: 1 })
        .to(hero, { x: PHONE.x, y: PHONE.y, scale: 0.6, duration: 1.4 }, '+=0.2')
        .to(others, { autoAlpha: 0.35, duration: 0.6 }, '<');

      // Beat 2: it waits, greys out, drifts away.
      tl.to(caps[0], { autoAlpha: 0, y: -16, duration: 0.4 })
        .to(caps[1], { autoAlpha: 1, y: 0, duration: 0.4 }, '<0.2')
        .to(q('.es-clock'), { autoAlpha: 1, duration: 0.4 }, '<')
        .to(q('.es-clock-min'), { rotation: 360 * 8, transformOrigin: '50% 100%', duration: 1.6, ease: 'none' })
        .to(q('.es-clock-hour'), { rotation: 260, transformOrigin: '50% 100%', duration: 1.6, ease: 'none' }, '<')
        .to(q('.es-enq--wa .es-enq-grey'), { autoAlpha: 0.75, duration: 1 }, '<')
        .to(q('.es-enq--wa .es-eyes-open'), { autoAlpha: 0, duration: 0.3 }, '<0.5')
        .to(q('.es-enq--wa .es-eyes-sad'), { opacity: 1, duration: 0.3 }, '<')
        .to(hero, { x: PHONE.x + 260, y: PHONE.y + 40, autoAlpha: 0, duration: 1 })
        .to(q('.es-clock'), { autoAlpha: 0, duration: 0.3 }, '<0.4');

      // Beat 3: rewind; SheetFlow catches it and saves it into the CRM.
      tl.to(caps[1], { autoAlpha: 0, y: -16, duration: 0.4 })
        .to(caps[2], { autoAlpha: 1, y: 0, duration: 0.4 }, '<0.2')
        .set(q('.es-enq--wa .es-enq-grey'), { autoAlpha: 0 })
        .set(q('.es-enq--wa .es-eyes-open'), { autoAlpha: 1 })
        .set(q('.es-enq--wa .es-eyes-sad'), { opacity: 0 })
        .to(hero, { x: PHONE.x, y: PHONE.y, autoAlpha: 1, duration: 0.5 })
        .to(q('.es-flow'), { strokeDashoffset: 0, duration: 1.2, ease: 'none' })
        .to(q('.es-crm'), { autoAlpha: 1, duration: 0.6 }, '<0.5')
        .to(hero, { x: ROW.x, y: ROW.y, scale: 0.45, duration: 1.2 }, '<0.2')
        .to(others, { x: (i) => ROW_ABS.x - REST[i].x, y: (i) => ROW_ABS.y - REST[i].y, scale: 0.3, autoAlpha: 0, duration: 1 }, '<')
        .from(q('.es-crm-row'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.5 });

      // Beat 4: morning; a slot is booked; the owner wakes.
      tl.to(caps[2], { autoAlpha: 0, y: -16, duration: 0.4 })
        .to(caps[3], { autoAlpha: 1, y: 0, duration: 0.4 }, '<0.2')
        .to(q('.es-day, .es-sun'), { autoAlpha: 1, duration: 1 }, '<')
        .to(q('.es-moon, .es-stars'), { autoAlpha: 0, duration: 0.6 }, '<')
        .to(q('.es-cal'), { autoAlpha: 1, duration: 0.6 }, '<0.3')
        .to(hero, { x: SLOT.x, y: SLOT.y, scale: 0.42, duration: 1.2 })
        .to(q('.es-owner-asleep'), { autoAlpha: 0, duration: 0.3 })
        .to(q('.es-owner-awake, .es-note'), { autoAlpha: 1, duration: 0.5 }, '<')
        .to({}, { duration: 0.6 });
    }, node);

    return () => {
      ctx.revert();
      node.classList.remove('es-live');
    };
  }, []);

  return (
    <Chapter
      id="how-it-works"
      mark={mark}
      tier={tier}
      tone={tone}
      grid={grid}
      kicker="How it works"
      title={
        <>
          Follow one enquiry <span className="text-ink-300">through the night.</span>
        </>
      }
      description="Scroll to see what happens to a single message, without a system and with one."
    >
      <div ref={root} className="es">
        <div className="es-pin">
          <div className="es-frame">
            <Stage />
          </div>
          <ol className="es-caps">
            {BEATS.map((b, i) => (
              <li key={b.id} className="es-cap">
                <span className="es-cap-time">
                  {String(i + 1).padStart(2, '0')} · {b.time}
                </span>
                <span className="es-cap-text">{b.text}</span>
              </li>
            ))}
          </ol>
          <p className="es-note-line">
            Illustration of a system we build. The CRM screen is a real one we built, shown with seeded demo
            data and names blurred.
          </p>
        </div>
      </div>
    </Chapter>
  );
}
