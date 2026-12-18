import type { ServicePage } from './services';

/**
 * The six growth-system services, in the priority order the founder set on
 * 2026-12-12: video first, then automation, content, websites, lead generation
 * and the end-to-end system that connects them.
 *
 * They use the same `ServicePage` shape as the automation pages, so the
 * existing template, sitemap, footer, llms.txt and Service structured data pick
 * them up with no other change.
 *
 * Copy rules (same as the rest of the site): plain words a 12-year-old can
 * follow; no outcome figures, guarantees, testimonials or client names; nothing
 * described as running that is not something SheetFlow builds today. The AI
 * receptionist is answered honestly as a scoped build, not an off-the-shelf
 * product. `integrations` name only tools in the published list
 * (`faq-integrations`), which `seo.spec.ts` enforces; video production has none,
 * because publishing destinations are not integrations SheetFlow has built. Every FAQ answers a real question people search for (AEO), in the
 * first sentence.
 */
export const growthServices: ServicePage[] = [
  {
    slug: 'ai-video-production',
    name: 'AI Video & Creative Production',
    serviceType: 'AI-assisted video production',
    shortLabel: 'AI Video',
    metaTitle: 'AI video production for businesses: founder films, ads, Reels and Shorts',
    metaDescription:
      'Founder films, promotional videos, product videos, Reels and Shorts, made with AI-assisted production and real direction. One long video becomes a set of shorts for every platform.',
    kicker: 'Video & creative',
    headline: 'People remember a business they have seen and heard.',
    lede: 'We make videos that explain what your business does and why it matters: founder films, promotional videos, product videos, Reels and Shorts. AI speeds up the production; a person directs every decision.',
    symptoms: [
      'Your business is good at what it does, but nobody would know it from your social pages.',
      'You recorded videos once, and they are still sitting on a phone.',
      'Every post is made from scratch, so posting stops when you get busy.',
    ],
    steps: [
      {
        title: 'We find the story first',
        detail:
          'A short call about your business, your customers and what makes you different. The script comes from that, in your own words.',
      },
      {
        title: 'We plan every shot',
        detail:
          'A storyboard shows what each scene looks like before anything is produced, so you approve the direction early.',
      },
      {
        title: 'AI-assisted production, human direction',
        detail:
          'Real footage, motion design and AI-generated backgrounds where they help. Anything AI-generated is labelled; your real work is never passed off as something else.',
      },
      {
        title: 'One video becomes many',
        detail:
          'The main film is cut into 9:16 Reels and Shorts and 4:5 feed videos, each with captions, a hook, a thumbnail and a clear next step.',
      },
      {
        title: 'Send raw footage, get a publishing system',
        detail:
          'Already filming? Send us the raw footage. We edit long-form and short-form versions, add subtitles and thumbnails, place each piece on a content calendar you approve, and prepare it for YouTube, Instagram, LinkedIn and Facebook. Nothing is posted without your approval, and each post is checked afterwards against the platform’s own numbers.',
      },
    ],
    integrations: [],
    faqs: [
      {
        id: 'faq-video-ai-how',
        question: 'How can a business create videos using AI?',
        answer:
          'Use AI for the slow parts, such as backgrounds, motion and repurposing, and keep a person in charge of the story and the final cut. We script from a conversation with you, film or use your existing footage, add AI-assisted visuals where they fit, and turn the result into platform-ready shorts.',
      },
      {
        id: 'faq-video-face',
        question: 'Do I have to appear on camera?',
        answer:
          'No, but it helps. Customers trust a business more when they can see who is behind it. If you prefer not to appear, the video can be built around your products, your premises or animated explanations instead.',
      },
      {
        id: 'faq-video-repurpose',
        question: 'Can one video be turned into Reels and Shorts?',
        answer:
          'Yes. We cut the main video at natural sentence breaks, so each short makes sense on its own, then add captions, a hook and a call to action sized for each platform.',
      },
    ],
    related: ['content-growth', 'websites'],
  },
  {
    slug: 'audio-production',
    name: 'AI-Assisted Music & Audio Production',
    serviceType: 'Music mixing, mastering and audio production',
    shortLabel: 'Audio',
    metaTitle: 'Music mixing, mastering and audio production with AI-assisted tools',
    metaDescription:
      'Creative direction, arrangement support, audio editing, vocal processing, mixing and mastering for artists, creators and brands. AI-assisted tools speed up the technical work; the music and its rights stay yours.',
    kicker: 'Music & audio',
    headline: 'Your song, finished properly.',
    lede: 'We help artists, creators and brands take a recording from rough to release-ready: creative direction, arrangement support, editing, vocal processing, mixing and mastering. AI-assisted tools handle the slow technical work; people make every creative call.',
    symptoms: [
      'The song is written and recorded, but it does not yet sound like the songs you hear on streaming platforms.',
      'Vocals, timing and levels need work, and nobody on the project has the time or the tools.',
      'Files, versions and feedback are scattered across chats, so nobody is sure which mix is the latest.',
    ],
    steps: [
      {
        title: 'Creative direction first',
        detail:
          'We listen to your recording and your references, and agree the sound you want before touching anything.',
      },
      {
        title: 'Arrangement, editing and vocals',
        detail:
          'Arrangement suggestions, timing and noise clean-up, vocal tuning, harmonies and layering. AI-assisted tools help with editing and clean-up; they do not write or perform your music.',
      },
      {
        title: 'Mixing and mastering',
        detail:
          'Each part is balanced into one mix, revised with your feedback, then mastered to the loudness that streaming platforms expect.',
      },
      {
        title: 'Quality check and delivery',
        detail:
          'A final listen on several systems, a loudness check, then the master and stems delivered with a short record of every version, so you always know which file is final.',
      },
    ],
    integrations: [],
    faqs: [
      {
        id: 'faq-audio-ai',
        question: 'Does AI make the music?',
        answer:
          'No. The composition, lyrics and performance stay yours. We use AI-assisted tools for technical work such as clean-up, separation and editing, and people make every creative decision.',
      },
      {
        id: 'faq-audio-rights',
        question: 'Who owns the song after mixing and mastering?',
        answer:
          'You do. Mixing and mastering is a service on your work; it gives us no ownership of the composition, the lyrics or the recording, and we never publish your music or credit without your written permission.',
      },
      {
        id: 'faq-audio-what-to-send',
        question: 'What do I need to send for mixing?',
        answer:
          'The separate tracks (stems) of your recording as WAV files, a rough mix if you have one, and two or three reference songs whose sound you like. We will tell you if anything is missing before work starts.',
      },
    ],
    related: ['ai-video-production', 'content-growth'],
  },
  {
    slug: 'ai-automation',
    name: 'AI Automation',
    serviceType: 'Business process automation',
    shortLabel: 'AI Automation',
    metaTitle: 'AI automation for small businesses: leads, CRM, WhatsApp, email and follow-ups',
    metaDescription:
      'AI automation that saves every enquiry, keeps your CRM up to date, sends approved WhatsApp and email follow-ups, and tells you when a customer needs you. Built in the tools you already own.',
    kicker: 'Automation',
    headline: 'Stop doing the same task twice.',
    lede: 'Most repetitive work in a business is the same steps in the same order: copy the enquiry, update the sheet, send the reply, remember the follow-up. We turn those steps into a system that runs them for you and calls you in when a decision is needed.',
    symptoms: [
      'Someone copies details from one place to another every day.',
      'Follow-ups happen when someone remembers, not when they should.',
      'You only find out what happened this week by asking around.',
    ],
    steps: [
      {
        title: 'We map one process with you',
        detail:
          'In a free 20-minute session we pick the task that wastes the most time and write down every step it takes today.',
      },
      {
        title: 'We connect the tools you already use',
        detail:
          'Your forms, sheets, CRM, WhatsApp and email are linked, so information moves on its own instead of being re-typed.',
      },
      {
        title: 'Approved messages only',
        detail:
          'Every automatic message uses wording you approve. WhatsApp only goes to people who agreed to hear from you, and a STOP reply always wins.',
      },
      {
        title: 'You stay in charge',
        detail:
          'The system handles the routine and sends you a short alert when a person should step in, such as a serious enquiry or an unusual request.',
      },
    ],
    integrations: ['n8n', 'Make', 'WhatsApp', 'Gmail', 'Google Sheets', 'Airtable', 'Telegram', 'Cal.com'],
    faqs: [
      {
        id: 'faq-automation-what',
        question: 'What is AI automation for a business?',
        answer:
          'It is software that does repetitive business steps for you, such as saving enquiries, updating records and sending follow-ups, and uses AI where judgement on text is useful. People still make the decisions; the system removes the copying, remembering and chasing.',
      },
      {
        id: 'faq-automation-whatsapp',
        question: 'Can I automate WhatsApp enquiries?',
        answer:
          'Yes, through the official WhatsApp Business Platform. New enquiries can be saved to your CRM, answered with a message you approved and handed to you when needed. Messages only go to people who contacted you or opted in.',
      },
      {
        id: 'faq-automation-receptionist',
        question: 'How does an AI receptionist work?',
        answer:
          'An AI receptionist answers a call or chat, says it is an AI, collects the reason and a callback time, saves it to your CRM and alerts you. This is a custom development project, not a ready-made product: we have not yet delivered one to a client, so we scope it after a discovery session and build it around your phone system and your rules.',
      },
    ],
    related: ['lead-capture', 'whatsapp-automation'],
  },
  {
    slug: 'content-growth',
    name: 'Content Growth & Distribution',
    serviceType: 'Content operations and social media distribution',
    shortLabel: 'Content Growth',
    metaTitle: 'Content growth systems: content calendars, repurposing and multi-platform publishing',
    metaDescription:
      'A content system for your business: a calendar, videos repurposed for every platform, captions and links prepared, and every post approved by you before it goes out.',
    kicker: 'Content & distribution',
    headline: 'Post consistently without starting from zero every time.',
    lede: 'Good content dies when posting depends on a free evening. We set up a content system: one plan, one calendar, one long video turned into many posts, and captions and links prepared for each platform. You approve; the system keeps the rhythm.',
    symptoms: [
      'You post a lot one week and nothing for a month.',
      'The same video goes everywhere with the same caption.',
      'You cannot tell which post brought you an enquiry.',
    ],
    steps: [
      {
        title: 'A plan built on your business',
        detail:
          'Topics come from the questions your customers actually ask and the work you actually do, not from a generic template.',
      },
      {
        title: 'Repurpose once, publish everywhere',
        detail:
          'Each long video is cut into platform-sized shorts with captions, a hook, a thumbnail and a call to action.',
      },
      {
        title: 'One calendar, with your approval',
        detail:
          'Every post sits in one calendar with its caption, link and date. Nothing is published until you approve it.',
      },
      {
        title: 'Know what brought the enquiry',
        detail:
          'Each post links to your website with a tag, so an enquiry shows which platform and which video it came from.',
      },
    ],
    integrations: ['Google Sheets', 'Airtable', 'Notion', 'n8n'],
    faqs: [
      {
        id: 'faq-content-automate-publishing',
        question: 'How can businesses automate social media publishing?',
        answer:
          'Plan posts in one calendar, prepare each platform version in advance, then publish through each platform’s official tools or API after approval. Some steps, such as Instagram scheduling or public YouTube uploads through the API, have platform rules, so we use the official route each platform allows.',
      },
      {
        id: 'faq-content-approval',
        question: 'Will anything be posted without my approval?',
        answer:
          'No. Every post waits for your approval. The system prepares, checks and schedules; you decide what goes out.',
      },
      {
        id: 'faq-content-tracking',
        question: 'Can I see which post brought me a customer?',
        answer:
          'Yes, for enquiries made through your website. Every link carries a campaign tag, and the tag is saved with the enquiry, so you can see the platform and the post that led to it.',
      },
    ],
    related: ['ai-video-production', 'growth-systems'],
  },
  {
    slug: 'websites',
    name: 'Website & Digital Presence',
    serviceType: 'Website design and development',
    shortLabel: 'Websites',
    metaTitle: 'Business websites and landing pages that turn visitors into enquiries',
    metaDescription:
      'Fast business websites and landing pages with clear services, a booking or enquiry form that saves every lead, and analytics that show what brings people in.',
    kicker: 'Websites',
    headline: 'A website should bring you enquiries, not just sit there.',
    lede: 'Your website is often the first place a customer checks whether you are real. We build fast, clear websites and landing pages where every service is explained simply and every enquiry is saved, even if the visitor leaves before booking.',
    symptoms: [
      'Visitors cannot tell what you offer within a few seconds.',
      'The contact form sends an email that gets buried.',
      'You do not know which pages people read before they call.',
    ],
    steps: [
      {
        title: 'Clear pages for each service',
        detail:
          'Each service gets its own page that says what it is, who it is for and how to start, in plain words.',
      },
      {
        title: 'An enquiry form that saves first',
        detail:
          'The form saves the enquiry before the visitor picks a time, so a lead is not lost if they leave halfway.',
      },
      {
        title: 'Booking built in',
        detail:
          'Visitors book a time themselves, and the booking lands in the same place as the enquiry.',
      },
      {
        title: 'Measured, privately',
        detail:
          'Page views and campaign tags show what brings people in, without selling your visitors’ data.',
      },
    ],
    integrations: ['Cal.com', 'Google Sheets', 'n8n'],
    faqs: [
      {
        id: 'faq-website-enquiries',
        question: 'How does a website bring in more enquiries?',
        answer:
          'By making the next step obvious and easy. Clear service pages, a short enquiry form, a visible booking button and fast loading on phones all reduce the reasons a visitor leaves without contacting you.',
      },
      {
        id: 'faq-website-own',
        question: 'Will I own the website?',
        answer:
          'Yes. The code, the domain and the accounts are yours. We build in your accounts so you are never locked in.',
      },
      {
        id: 'faq-website-existing',
        question: 'Can you improve my existing website instead of rebuilding it?',
        answer:
          'Often, yes. We first check what already works, such as pages that rank or forms that convert, and keep it. A rebuild only makes sense when the current site blocks the changes you need.',
      },
    ],
    related: ['lead-capture', 'content-growth'],
  },
  {
    slug: 'lead-generation',
    name: 'Lead Generation & Sales Systems',
    serviceType: 'Lead generation and sales pipeline automation',
    shortLabel: 'Lead Generation',
    metaTitle: 'Lead generation and sales systems: research, qualification, CRM pipelines and follow-up',
    metaDescription:
      'Find the right businesses or customers, keep every lead in one pipeline, follow up on time and get alerted when a lead is ready for a conversation. Consent-first and built in your own CRM.',
    kicker: 'Leads & sales',
    headline: 'Every lead in one place, and the next step always clear.',
    lede: 'Leads go cold in the gaps: between a form and a reply, between a first call and a follow-up. We build a pipeline that keeps every lead visible, scores them with clear rules, schedules the follow-ups and tells you who needs a personal call.',
    symptoms: [
      'Leads live in different sheets, inboxes and phones.',
      'Nobody is sure which leads were followed up and when.',
      'Good leads and poor fits get the same amount of attention.',
    ],
    steps: [
      {
        title: 'Research the right prospects',
        detail:
          'Public business information is gathered and filtered against the kind of customer you want, so outreach starts from a relevant list.',
      },
      {
        title: 'One pipeline',
        detail:
          'Every lead gets a record with its source, stage and next action, in a CRM or sheet you own.',
      },
      {
        title: 'Transparent qualification',
        detail:
          'Leads are scored with simple rules you can read and change. Missing information is marked unknown, never guessed.',
      },
      {
        title: 'Founder handoff',
        detail:
          'When a lead is ready for a real conversation, you get an alert with the context, so you can take over personally.',
      },
    ],
    integrations: ['Google Sheets', 'Airtable', 'HubSpot', 'Pipedrive', 'n8n', 'WhatsApp', 'Gmail', 'Telegram'],
    faqs: [
      {
        id: 'faq-leads-follow-up',
        question: 'How does automated lead follow-up work?',
        answer:
          'When someone enquires, their details are saved automatically, an approved first reply can go out, follow-ups are scheduled at set intervals, and you are alerted when a lead replies or looks serious. Any reply such as STOP ends the sequence.',
      },
      {
        id: 'faq-leads-consent',
        question: 'Is automated outreach allowed?',
        answer:
          'It depends on the channel and the country. We only message people who contacted you or agreed to be contacted on that channel, follow WhatsApp and email rules, and never use unsolicited robocalls.',
      },
      {
        id: 'faq-leads-crm',
        question: 'Do I need a new CRM?',
        answer:
          'Usually not. The pipeline can live in a Google Sheet, Airtable or the CRM you already pay for. We add structure, not another subscription.',
      },
    ],
    related: ['crm-automation', 'growth-systems'],
  },
  {
    slug: 'growth-systems',
    name: 'End-to-End Growth Systems',
    serviceType: 'Connected growth system design',
    shortLabel: 'Growth Systems',
    metaTitle: 'End-to-end growth systems: content, website, leads, follow-up and booking, connected',
    metaDescription:
      'One connected system from content to customer: videos bring attention, the website captures the enquiry, the CRM qualifies it, follow-ups run on time and you take the sales conversation.',
    kicker: 'Connected growth',
    headline: 'From the first view to a booked call, in one system.',
    lede: 'Most businesses have the pieces: some videos, a website, a spreadsheet, WhatsApp. What they lack is the connection between them. We design the whole journey, so attention turns into enquiries, enquiries into conversations and nothing falls through the gaps.',
    symptoms: [
      'Your content, website and follow-up are run as separate jobs.',
      'People watch your videos, but you cannot see if any of them enquired.',
      'You are the glue that holds every tool together.',
    ],
    steps: [
      {
        title: 'Content brings attention',
        detail: 'Videos and posts explain what you do and point to the right page on your website.',
      },
      {
        title: 'The website captures the enquiry',
        detail: 'The enquiry is saved with the post it came from, before the visitor even books.',
      },
      {
        title: 'The system qualifies and follows up',
        detail: 'The lead is organised, scored with clear rules and followed up with approved messages.',
      },
      {
        title: 'You take the conversation',
        detail: 'Serious leads reach you with context, ready for a booked call, a proposal and onboarding.',
      },
    ],
    integrations: ['Cal.com', 'Google Sheets', 'n8n', 'WhatsApp', 'Gmail', 'Telegram'],
    faqs: [
      {
        id: 'faq-growth-what',
        question: 'What is a growth system?',
        answer:
          'A growth system connects how a business gets attention, captures enquiries, follows up and books conversations, so each step hands over to the next without manual copying. It is designed around your business, not installed from a box.',
      },
      {
        id: 'faq-growth-start',
        question: 'Do I have to build everything at once?',
        answer:
          'No. Most businesses start with the step that loses them the most, often follow-up or enquiry capture, and connect the rest over time.',
      },
      {
        id: 'faq-growth-cost',
        question: 'How much does a growth system cost?',
        answer:
          'It depends on which parts you need and the tools you already have, so custom systems are quoted after a free 20-minute discovery session. You will know the scope and the price before anything is built.',
      },
    ],
    related: ['content-growth', 'lead-generation'],
  },
];
