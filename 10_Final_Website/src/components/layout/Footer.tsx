import { Logo } from '@/components/ui/Logo';
import { SOCIALS } from '@/content/socials';
import { services } from '@/content/services';
import { projects } from '@/content/work';

/**
 * The Services group points at the four real pages rather than sending every
 * label to the same anchor — several links to one destination is a dark
 * pattern for a crawler and useless for a reader.
 *
 * **That same defect was still present in the old "Who it's for" group**, whose
 * five labels all resolved to `/#customers`, and in "Case Studies", which was a
 * sixth link to it. The group is now Work, and every entry is a distinct page
 * that exists. Fixing it in one place and leaving it in another is how the
 * pattern survives a review.
 *
 * Every remaining fragment is root-relative. A bare `#faq` resolves against
 * the current page, so from `/services/...` it pointed at nothing.
 */
const FOOTER_GROUPS = [
  {
    title: 'Services',
    links: [
      ...services.map((s) => ({ label: s.shortLabel, href: `/services/${s.slug}` })),
      { label: 'Reporting Dashboards', href: '/#reports' },
      { label: 'All services', href: '/services' },
    ],
  },
  {
    title: 'Work',
    links: [
      ...projects.map((p) => ({ label: p.shortLabel, href: `/work/${p.slug}` })),
      { label: 'All work', href: '/work' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Pricing', href: '/pricing' },
      { label: 'Integrations', href: '/#integrations' },
      { label: 'FAQ', href: '/#faq' },
      // Machine-readable brief for language models. Linked rather than left
      // to discovery so crawlers that never guess at /llms.txt still find it.
      { label: 'For AI assistants', href: '/llms.txt' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Book 20 minutes', href: '/book' },
      { label: 'Contact', href: '/#contact' },
      // On every page, because the notice must be easy to reach wherever a
      // visitor is, not only from the form that links it (D47).
      { label: 'Privacy', href: '/privacy' },
    ],
  },
];

// Moved to `@/content/socials` (2026-12-18) so the closing CTA uses the same
// verified list.


export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="container-edge py-20">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-6">
          <div className="col-span-2 flex flex-col gap-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-ink-300">
              We build AI automation systems that capture leads, follow up, book clients, and run the busywork — so your business runs itself.
            </p>
            <div className="mt-2 flex items-center gap-2 text-[11px] uppercase tracking-widest text-ink-400">
              <span className="h-1.5 w-1.5 rounded-full bg-signal-success animate-pulse-live" />
              Now taking new clients
            </div>

            {/* Social links */}
            <div className="mt-4 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  data-cursor="hover"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-ink-300 transition-all hover:border-accent/50 hover:bg-accent/10 hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              {/* h3, not h4: the nearest preceding heading is the section h2,
                  and skipping a level breaks screen-reader outline navigation. */}
              <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-ink-400">
                {group.title}
              </h3>
              <ul className="flex flex-col">
                {group.links.map((l) => (
                  <li key={l.label}>
                    {/* inline-flex + min-h-[24px] gives the link a 24px pointer
                        target (WCAG 2.2 SC 2.5.8). At 13px the text box alone
                        is 16px tall, which is under the floor on touch. */}
                    <a
                      href={l.href}
                      className="inline-flex min-h-[24px] items-center text-[13px] text-ink-300 transition-colors hover:text-white"
                      data-cursor="hover"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-ink-400 md:flex-row md:items-center">
          <span>© 2026 SheetFlow AI · AI Automation Agency</span>
        </div>
      </div>
    </footer>
  );
}
