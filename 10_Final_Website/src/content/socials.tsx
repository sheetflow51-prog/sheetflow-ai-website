/**
 * SheetFlow's public social profiles, one list for the footer and the closing
 * CTA. Every URL here was checked to resolve to SheetFlow's own profile; add a
 * network only once its profile exists. The marks are single-colour glyphs,
 * which both Instagram's and LinkedIn's brand guidelines allow on dark grounds.
 */
export const SOCIALS = [
  {
    label: 'SheetFlow on X',
    href: 'https://x.com/sheetflow51',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'SheetFlow on Instagram',
    href: 'https://www.instagram.com/sheetflow51',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-[18px] w-[18px]" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'SheetFlow on LinkedIn',
    href: 'https://www.linkedin.com/in/yashu-sharma-79b963177/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM3 9h4v12H3zM10 9h3.8v1.71h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.86V21h-4z" />
      </svg>
    ),
  },
  /* No GitHub link since D39: the profile lists public repositories named
     after former clients, which would undo the anonymization one click away.
     Restore it once those repositories are private or renamed. */
];
