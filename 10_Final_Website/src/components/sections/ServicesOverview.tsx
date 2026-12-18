import Link from 'next/link';
import { ArrowUpRight, CalendarDays, Clapperboard, Globe, Music, Network, Target, Workflow } from 'lucide-react';
import { Chapter } from '@/components/vos';
import { beat } from '@/content/narrative';
import { growthServices } from '@/content/growth-services';

/**
 * What SheetFlow does, directly under the hero (2026-12-12).
 *
 * The six growth services in the founder's priority order, each in one plain
 * sentence, then the journey that connects them. The journey is the
 * differentiator: the services are the parts, the connection is the product.
 *
 * Server component, no JavaScript. Names and links come from
 * `content/growth-services.ts`, so a renamed service cannot drift from its page.
 */

const ICONS = {
  'ai-video-production': Clapperboard,
  'audio-production': Music,
  'ai-automation': Workflow,
  'content-growth': CalendarDays,
  websites: Globe,
  'lead-generation': Target,
  'growth-systems': Network,
} as const;

/** One sentence each, readable by a 12-year-old. */
const PLAIN: Record<string, string> = {
  'ai-video-production': 'Founder films, ads, Reels and Shorts that show people what you do.',
  'audio-production': 'Your recording edited, mixed and mastered. The music and its rights stay yours.',
  'ai-automation': 'Enquiries saved, records updated and follow-ups sent, without the copying.',
  'content-growth': 'One plan, one calendar, posts ready for every platform. You approve each one.',
  websites: 'A fast website that explains your services and saves every enquiry.',
  'lead-generation': 'Every lead in one pipeline, followed up on time, handed to you when ready.',
  'growth-systems': 'All of it connected, from the first view to a booked call.',
};

const JOURNEY = [
  'Content',
  'Attention',
  'Website',
  'Enquiry',
  'Lead saved',
  'Qualified',
  'Follow-up',
  'Booking',
  'Conversation',
  'Onboarding',
];

export function ServicesOverview() {
  const { mark, tier, tone, grid } = beat('services-overview');

  return (
    <Chapter
      id="services-overview"
      mark={mark}
      tier={tier}
      tone={tone}
      grid={grid}
      kicker="What we do"
      title={
        <>
          Six services.{' '}
          <span className="text-ink-300">One connected way to grow.</span>
        </>
      }
      description="Pick the part you need most today. Each one is built to connect to the others when you are ready."
    >
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {growthServices.map((s) => {
          const Icon = ICONS[s.slug as keyof typeof ICONS] ?? Network;
          return (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="card-interactive group flex h-full flex-col gap-3 p-6"
                data-cursor="hover"
              >
                <Icon className="h-6 w-6 text-accent-bright" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="font-display text-[20px] font-semibold leading-snug text-white">
                  {s.name}
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-300 text-pretty">{PLAIN[s.slug]}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[13px] text-white/80">
                  How it works
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-12">
        <p className="text-center text-[12px] font-medium uppercase tracking-widest text-accent-bright/80">
          The connected journey
        </p>
        <ol className="journey mt-5" aria-label="The connected growth journey, step by step">
          {JOURNEY.map((step, i) => (
            <li key={step} className="journey-step">
              <span className="journey-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </Chapter>
  );
}
