// All portfolio copy lives here. Text wrapped in **double asterisks** renders bold, *single* renders italic.

export const PROFILE = {
  name: 'Dharan Gokul R',
  wordmark: 'dharangokul.design',
  handle: '@dharangokul',
  headline: 'Senior Product Designer · AI & SaaS UX · Design Engineer',
  photo: '/images/dharan-portrait.webp',
  photoFull: '/images/dharan-full.webp',
  location: 'Coimbatore, Tamil Nadu',
  email: 'dharangokulcse143@gmail.com',
  linkedin: 'linkedin.com/in/dharangokul',
  linkedinHref: 'https://linkedin.com/in/dharangokul',
  website: 'dharangokuldesigner.netlify.app',
  websiteHref: 'https://dharangokuldesigner.netlify.app',
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'approach', label: 'Approach' },
  { id: 'work', label: 'Work' },
  { id: 'impact', label: 'Impact' },
  { id: 'process', label: 'Process' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Career' },
];

export const TRACKED_SECTIONS = ['hero', ...NAV_ITEMS.map((n) => n.id), 'contact'];

// Hero poster: small uppercase notes placed on a Swiss grid around the wordmark.
export const POSTER = {
  est: 'EST. 2021',
  sign: 'WITH CARE',
  under: ['PRODUCT', 'AI & SAAS UX', 'DESIGN ENGINEER'],
  handle: [PROFILE.wordmark.toUpperCase(), 'LINKEDIN.COM/IN/DHARANGOKUL'],
  notes: {
    topLeft: 'SENIOR PRODUCT\nDESIGNER.\nAI & SAAS UX,\nFIGMA SYSTEMS AND\nPRODUCTION FRONT-END.',
    topRight: 'ACCOUNTING, FINTECH,\nLENDING, LOGISTICS\nAND AVIATION.\nI LEARN THE DOMAIN\nBEFORE I DESIGN.',
    corner: 'COIMBATORE, INDIA.\nAVAILABLE NOW.',
    bottomLeft: 'EVERY PROJECT\nIS A COLLABORATION.\nI DIVE INTO HOW YOUR\nUSERS WORK, TURNING\nIDEAS INTO INTERFACES\nTHAT SHIP, SCALE\nAND MEAN SOMETHING.',
    bottomRight: 'PRODUCTS THAT\nSHIP, NOT JUST\nMOCKUPS.',
  },
};

export const DEFINITION = {
  phonetic: '[ˈdʌrən ˈɡoʊkʊl dɪˈzaɪn] · noun',
  line: 'Design **with research** for the people who use it, and **with code** for the people who build it.',
};

export const PROFILE_CARD = {
  bio: [
    '**Dharan Gokul R** is a Product Designer with 5+ years designing and shipping products for **accounting & bookkeeping, fintech, mortgage lending, oil & gas logistics and aviation**.',
    'Sole designer on Integra Balance AI, an AI bookkeeping platform for accounting firms, I own the full cycle — research with accounting-firm users, Figma prototyping and production front-end code. I design **human-AI workflows accountants can review, correct and trust**, and use **Claude AI to prototype in code**. Shipped 15+ products and cut revision cycles by ~40%.',
  ],
  facts: ['Senior Product Designer', 'Design Engineer', 'Google UX Certified'],
};

export type Principle = { title: string; paragraphs: string[]; theme: 'dark' | 'light'; visual: 'spheres' | 'desk' | 'code' };

export const PRINCIPLES: Principle[] = [
  {
    title: 'Relevant Design',
    theme: 'dark',
    visual: 'spheres',
    paragraphs: [
      'Good design — it’s about finding the right solution.',
      'I start by learning the domain — how a bookkeeper closes a client’s month, how an issuer tracks an offering, how a borrower compares mortgages — then design workflows, and automation people can review, correct and trust, that serve both users and the business.',
    ],
  },
  {
    title: 'Communication',
    theme: 'light',
    visual: 'desk',
    paragraphs: [
      'Every design process starts with communication.',
      'Discovery sessions, clear rationale at each milestone and annotated specs for developers turn ideas into precise decisions.',
      'It’s the difference between delivering what was asked for and building something that goes beyond it.',
    ],
  },
  {
    title: 'Design × Code',
    theme: 'dark',
    visual: 'code',
    paragraphs: [
      'I ship what I design.',
      'Production-ready HTML, CSS, JavaScript and React straight from my own Figma files — and Claude AI to prototype ideas in code before they’re polished.',
      'No handoff drift, ~40% fewer revision cycles, zero layout bugs after launch.',
    ],
  },
];

export const IMPACT = [
  { metric: '−20%', label: 'Initial load', body: 'Integra Balance AI, through lazy loading and asset optimisation.' },
  { metric: '−40%', label: 'Revision cycles', body: 'Shipping production front-end straight from my own Figma files.' },
  { metric: '+60s', label: 'Session duration', body: 'Across 10 websites via A/B testing and mobile fixes (Google Analytics).' },
  { metric: '20+', label: 'Responsive fixes', body: '12+ in IAMS rebuilt in Bootstrap 5, 8+ critical failures in MADISON.' },
  { metric: '15+', label: 'Products shipped', body: 'End to end, including 15+ WordPress and WooCommerce builds.' },
  { metric: '100%', label: 'On-time delivery', body: '2.5 years at the agency while mentoring 2 junior designers.' },
];

export type Project = {
  id: string;
  num: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  chips: string[];
  // Case study modal
  tag: string;
  fullTitle: string;
  role: string;
  metrics: string[];
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  // Optional real screenshot shown on the card and in the case study (instead of the drawn visual)
  image?: { src: string; alt: string; position?: string };
  // Live product links shown in the case study
  links?: { label: string; href: string }[];
  // Optional before → after feature updates shown in the case study
  updates?: {
    label: string;
    intro: string;
    items: { title: string; before: string; after: string; impact: string }[];
    principles?: string[];
    note?: string;
  };
};

export const PROJECTS: Project[] = [
  {
    id: 'integra',
    num: '01',
    category: 'Accounting · AI SaaS',
    title: 'Integra Balance AI',
    subtitle: 'AI bookkeeping platform for accounting firms',
    summary:
      'Bookkeeping automation for accounting firms — AI transaction categorisation, bank reconciliation and invoice / bill extraction across QuickBooks Online, QuickBooks Desktop and Xero. Sole designer: research with accounting-firm users, the Figma system and the production front-end.',
    chips: ['−20% initial load', '−40% revision cycles'],
    tag: 'Mar 2024 — Present · IGS AI Automation and AI India Pvt Ltd',
    fullTitle: 'Integra Balance AI',
    role: 'Product Designer (UI/UX & Front-End)',
    metrics: ['~20% faster initial load', '~40% fewer revision cycles', '3 critical bottlenecks fixed pre-launch', '4 browsers verified', '8 modules → 1 work queue (2.0)', '17+ doc statuses → 5 stages + 4 flags'],
    problem:
      'Accounting firms keep the books for many clients at once, across QuickBooks Online, QuickBooks Desktop and Xero. Their staff review AI-driven transaction categorisation, bank reconciliation and data extracted from invoices, bills, credit notes and checks — high-stakes work where a wrong posting lands in a client’s ledger, so automated results alone weren’t enough to trust.',
    solution:
      'Owned the product end to end as the only designer: research and usability testing with accounting-firm users, personas for firm admins, staff and their clients, user flows, wireframes and Figma prototypes. Built a Figma component library now used across every module — categorisation, reconciliation, documents, client portal — then shipped the front-end myself in HTML5, CSS3 (Bootstrap 5) and JavaScript.',
    outcome:
      'Found and resolved 3 critical bottlenecks in accountants’ review workflows before release, cut designer-to-developer revision cycles by ~40%, reduced initial page load by ~20%, and launched with zero reported layout or accessibility bugs.',
    stack: ['Accounting Workflows', 'Human-in-the-Loop AI', 'Usability Testing', 'Figma Design System', 'HTML5 / CSS3', 'Bootstrap 5', 'JavaScript', 'WCAG'],
    image: { src: '/images/integra-login.webp', position: 'left center', alt: 'Integra Balance AI login screen: purple brand panel with the headline “Put your client’s bookkeeping on Autopilot” beside the sign-in form' },
    links: [{ label: 'Integra Balance AI', href: 'https://app.integrabalance.ai' }],
    updates: {
      label: 'Integra Balance AI 2.0 · Before → After',
      intro:
        'The biggest change in the 2.0 redesign: moving staff from **eight separate modules to one prioritised work queue**, plus platform-correct wording, honest automation copy and numbers you can click into.',
      items: [
        {
          title: 'One work queue instead of eight modules',
          before: 'Staff switched between Categorisation, Recon, Statements, Invoices, Bills, Credit notes, Checks, Chat and Tasks to find work.',
          after: 'One “Up next” queue sorted by severity, with platform badges and keyboard review.',
          impact: 'Fewer context switches — close status for 40 clients goes from ~200 module checks to 1 screen (estimate).',
        },
        {
          title: 'Platform-correct status words',
          before: 'QBD showed “Synced” / “Disconnected”; Xero clients showed “Not started” for reconciliation.',
          after: 'QBD uses “Manual fetch” / “Fetch overdue”; “Not started” is never shown for Xero.',
          impact: 'Removes false alarms and wrong reads for every role.',
        },
        {
          title: 'Auto-approval rules disclose consequences',
          before: 'Rules approved silently, with no visible source.',
          after: '“Save as bank rule” sits above Submit and states that future matches post without review; an AI flag always shows On / Warning / Off.',
          impact: 'Lower risk of unreviewed postings and a clearer audit trail.',
        },
        {
          title: 'Simpler document statuses',
          before: '17–25+ production statuses across Invoices, Bills, Credit notes and Checks.',
          after: '5 stages (Reading, To check, To code, Posting, Posted) + 4 flags (Can’t read, Needs client, Post failed, Invalid). Approve stays disabled until the source is seen.',
          impact: 'Staff know the next action at a glance; 6 message patterns replace 15 errors.',
        },
        {
          title: 'Reconciliation reminders reach the right person',
          before: 'Every client got statement emails on a “3 days after last recon” rule.',
          after: 'Statement provider set per bank account; due = period end + bank lag; escalation at +3 / +7 / +10 days; white-label clients get “Notify” emails in the firm’s brand.',
          impact: 'Fewer wrong or early reminders.',
        },
        {
          title: 'Tasks, Instructions & Questions in one Notebook drawer',
          before: 'Separate pages — staff lost context while categorising.',
          after: 'A push drawer beside the Work page; Daily / Monthly / Quarterly / Annual tasks weighted so compliance work ranks higher.',
          impact: 'Instructions stay visible while working; deadlines are less likely to slip.',
        },
        {
          title: 'Client portal shows everything pending in one place',
          before: 'Five item types in separate sections that disappeared when empty.',
          after: '“Needs your attention” grouped by type, age-coloured, with a reply confirmation and an “All caught up” state.',
          impact: 'Fewer missed client answers.',
        },
        {
          title: 'Documents can be reclassified safely',
          before: 'Wrong-type files in “Others” had to be downloaded, deleted and re-uploaded.',
          after: 'Single and bulk move, a review-and-revert list, and a duplicate check (hash + fields) before OCR.',
          impact: 'Less rework and fewer duplicate bills.',
        },
        {
          title: 'Every number is trustworthy and clickable',
          before: 'Display-only counts, “N/A” cells and contradicting KPI cards; Firm Admin and Staff saw the same view.',
          after: 'Every count has an age and a drill-down to the clients behind it, with a role-aware default dashboard.',
          impact: 'Managers act on the dashboard instead of re-checking it.',
        },
        {
          title: 'Bank statements, chat & notifications',
          before: 'Folder navigation (5 clicks) filed by upload date; sender-based chat; one generic, amber notification style.',
          after: 'Account × month coverage grid with a 5-step guided upload; Internal / External chat tabs; actor + action notification rows and a calm violet info banner.',
          impact: 'Missing months are visible, it’s clear who is blocking, and messaging is calmer.',
        },
      ],
      principles: [
        '**Platform changes words, not layout** — QBO/Xero sync continuously; QBD needs a manual fetch.',
        '**Colour = severity** — red / amber / green for risk; done items fade to grey.',
        '**Dollars before counts** — variance (“wrong”) outranks item counts (“behind”).',
        '**Every number has an age and a drill-down.**',
        '**No source, no sign-off** — Approve stays disabled until the document is seen.',
        '**Honest automation copy** — say when something posts without review.',
        '**Brand-safe badges** — plain platform names, no QuickBooks green or Xero blue.',
        '**Accessibility** — greys and status colours audited against WCAG AA 4.5:1.',
      ],
      note: 'Design changes delivered as prototypes, canvases and specs; impact figures are expected, not yet measured.',
    },
  },
  {
    id: 'iams',
    num: '02',
    category: 'Accounting · Enterprise app',
    title: 'IAMS',
    subtitle: 'Accounting management app — responsive rebuild',
    summary: 'IAMS is an accounting management application used by IGS. Diagnosed 12+ responsiveness failures in its legacy UI and rebuilt it from the ground up in Bootstrap 5 so it works on tablet and mobile.',
    chips: ['12+ failures fixed', 'Bootstrap 5'],
    tag: 'IGS AI Automation and AI India Pvt Ltd',
    fullTitle: 'IAMS — Legacy UI Rebuild',
    role: 'Product Designer (UI/UX & Front-End)',
    metrics: ['12+ responsiveness failures fixed', 'Bootstrap 5 rebuild', 'Cross-browser tested'],
    problem: 'IAMS, an accounting management application, broke across tablet and mobile viewports — 12+ distinct responsiveness failures that got in the way of day-to-day accounting work off the desktop.',
    solution: 'Audited every breakpoint, then rebuilt the interface on a clean Bootstrap 5 grid and component set instead of patching the legacy CSS.',
    outcome: 'All 12+ responsiveness failures fixed, with a maintainable Bootstrap 5 codebase in place of the legacy layout.',
    stack: ['UX Audit', 'Bootstrap 5', 'Responsive Layout', 'Cross-Browser QA'],
    links: [{ label: 'IAMS', href: 'https://ams-igs-accounting.com/login.jsp' }],
  },
  {
    id: 'madison',
    num: '03',
    category: 'Fintech · Capital raising',
    title: 'MADISON',
    subtitle: 'Reg D 506(c) capital-raising platform — full UI redesign',
    summary: 'Full UI redesign of MADISON, a platform for running Reg D 506(c) capital raises — offering landing pages, pitch decks, PPMs and real-time investor analytics. Fixed 8+ critical responsiveness failures; zero reported UI errors post-launch.',
    chips: ['8+ critical fixes', '0 UI errors post-launch'],
    tag: 'App Innovation Technologies · Selected project',
    fullTitle: 'MADISON',
    role: 'UI/UX & Web Designer, Front-End Developer',
    metrics: ['Full UI redesign', '8+ critical responsiveness failures fixed', '0 reported UI errors post-launch'],
    problem: 'Issuers raising capital under Reg D 506(c) publish an offering — landing page, pitch deck and private placement memorandum (PPM) — and need to know who is engaging with it. MADISON’s existing UI had 8+ critical responsiveness failures, undermining trust in a product built around investor-facing material.',
    solution: 'Redesigned the full MADISON UI — including the real-time analytics views (active users, page views, activity by location) that show issuers the who, what, when and where of their offering — and fixed every failing breakpoint so it works on desktop and mobile.',
    outcome: 'Reported UI errors dropped to zero post-launch.',
    stack: ['Fintech UX', 'Capital Raising', 'Analytics Dashboards', 'UI Redesign', 'Responsive Fixes', 'Cross-Browser QA'],
    image: { src: '/images/madison-analytics.webp', alt: 'MADISON website: “Real-Time Analytics” section with a phone showing active users, page views and a map of user activity by location' },
    links: [{ label: 'MADISON', href: 'https://madisonave.tech/' }],
  },
  {
    id: 'ics',
    num: '04',
    category: 'Multi-role product',
    title: 'Interactive Control Systems',
    subtitle: '3 role-based workflows',
    summary: 'Designed 3 role-based flows (Admin, Staff, User) and built the entire front-end — zero post-launch layout bugs.',
    chips: ['Admin · Staff · User', '0 layout bugs'],
    tag: 'App Innovation Technologies · Selected project',
    fullTitle: 'Interactive Control Systems (ICS)',
    role: 'UI/UX & Web Designer, Front-End Developer',
    metrics: ['3 role-based flows', 'Entire front-end built', '0 post-launch layout bugs'],
    problem: 'Admins, staff and end users each needed different permissions and tasks, risking a cluttered interface with high cognitive load.',
    solution: 'Mapped separate role-based user flows and wireframes for Admin, Staff and User in Figma, then implemented the complete production front-end.',
    outcome: 'Shipped all three role experiences with zero post-launch layout bugs.',
    stack: ['Role-Based UX', 'User Flows', 'Interactive Prototyping', 'HTML5 / CSS3', 'JavaScript'],
  },
  {
    id: 'rigroutes',
    num: '05',
    category: 'Oil & gas · Logistics',
    title: 'Rigroutes',
    subtitle: 'Oilfield route safety — marketing site + web app',
    summary: 'Rigroutes is built for oilfield route safety — route assessment and directions to rig sites. Designed both its marketing site and its internal web app within a single project timeline.',
    chips: ['2 products', '1 timeline'],
    tag: 'App Innovation Technologies · Selected project',
    fullTitle: 'Rigroutes — Oilfield Route Safety',
    role: 'UI/UX & Web Designer, Front-End Developer',
    metrics: ['2 products designed', '1 project timeline'],
    problem: 'Getting crews and equipment to remote rig sites depends on directions that are accurate and safe — “directions are demanding, managing directions should be simple”. Rigroutes needed a public site that explains its route-assessment service and an internal web app for operations, designed together on one deadline.',
    solution: 'Built one shared Figma design language — from the “Built for Oilfield Route Safety” hero and route-assessment messaging to the operations app — so both products could be designed and reviewed in parallel.',
    outcome: 'Delivered both the marketing site and the internal web app within the same project timeline.',
    stack: ['Oil & Gas Logistics', 'Web App UI', 'Marketing Website', 'Figma Components', 'Responsive Design'],
    image: { src: '/images/rigroutes-home.webp', alt: 'Rigroutes homepage: oil rig at sunrise behind the headline “Built for Oilfield Route Safety”' },
    links: [{ label: 'Rigroutes', href: 'https://rigroutes.com/' }],
  },
  {
    id: 'exhale',
    num: '06',
    category: 'Mortgage lending · E-commerce',
    title: 'ExhaleLending & Premiumsafetydocs',
    subtitle: 'Mortgage lender site + safety-docs store',
    summary: 'ExhaleLending: a mortgage lender’s site that guides borrowers to purchase, refinance and consultation paths, with lead-capture forms and under 2.5s mobile load. Premiumsafetydocs: a WooCommerce + Stripe store for safety documents; first 50 transactions with zero support tickets.',
    chips: ['<2.5s mobile load', '50 orders · 0 tickets'],
    tag: 'App Innovation Technologies · Selected projects',
    fullTitle: 'ExhaleLending & Premiumsafetydocs',
    role: 'UI/UX & Web Designer, Front-End Developer',
    metrics: ['Under 2.5s mobile load (Lighthouse)', 'Lead-capture forms', 'WooCommerce + Stripe', 'First 50 transactions, 0 support tickets'],
    problem: 'People shopping for a mortgage compare lenders quickly, often on their phones. ExhaleLending needed a fast site that turns that visit into an enquiry — clear paths for buying, refinancing or getting advice, plus sections for borrowers, real estate professionals and investors. Premiumsafetydocs needed a store that could take payments reliably from day one.',
    solution: 'Built ExhaleLending around the borrower’s decision — Purchase, Refinance and Consultation paths under “Mortgage Solutions Made Simple” — with lead-capture forms, and tuned assets and scripts against Lighthouse. Designed and built the Premiumsafetydocs WooCommerce + Stripe checkout.',
    outcome: 'ExhaleLending loads in under 2.5s on mobile; Premiumsafetydocs processed its first 50 transactions with zero support tickets.',
    stack: ['Mortgage Lending', 'Lead Capture', 'WordPress', 'WooCommerce', 'Stripe', 'Lighthouse'],
    image: { src: '/images/exhalelending-home.webp', position: '90% center', alt: 'ExhaleLending homepage: hero headline “Fostering Wealth and Dreams Through Homeownership” above Purchase, Refinance and Consultation service cards' },
    links: [{ label: 'ExhaleLending', href: 'https://exhalelending.com/' }, { label: 'Premiumsafetydocs', href: 'https://premiumsafetydocs.com/' }],
  },
  {
    id: 'globalaces',
    num: '07',
    category: 'Aviation · Certification',
    title: 'Global Aces',
    subtitle: 'Aircraft TC & STC validation company website',
    summary: 'Designed and built the Global Aces website on WordPress — a clear, credible home for a company that validates aircraft Type Certificates (TC) and Supplemental Type Certificates (STC).',
    chips: ['Website design', 'WordPress build'],
    tag: 'Selected project · Website design',
    fullTitle: 'Global Aces — Aviation Certification Website',
    role: 'UI/UX & Web Designer, WordPress Developer',
    metrics: ['Website designed end to end', 'Built on WordPress', 'Who we are · What we do · News · Contact'],
    problem: 'Validating a Type Certificate (TC) or Supplemental Type Certificate (STC) means getting another country’s aviation authority to accept an aircraft design approval — specialist, regulated work. Global Aces, which positions itself as the global leader in TC and STC validations, needed a website that explains this simply and earns trust with aviation clients.',
    solution: 'Designed a full-bleed aviation hero (“Ready to Take-off?”) with two clear paths — Who we are and What we do — and a simple navigation across Home, Who we are, What we do, News and Contact, then built it on WordPress so the team can publish news and update pages themselves.',
    outcome: 'A live WordPress site that presents Global Aces’ certification services clearly, with content the team manages without a developer.',
    stack: ['Aviation Certification', 'Web Design', 'WordPress', 'Responsive Design', 'CMS Setup'],
    image: { src: '/images/global-aces-home.webp', alt: 'Global Aces homepage: aircraft on a runway at sunset under the headline “The global leader of aircraft TC and STC validations”' },
    links: [{ label: 'Global Aces', href: 'https://global-aces.com/' }],
  },
  {
    id: 'sportizee',
    num: '08',
    category: 'Sports · Turf booking',
    title: 'Sportizee',
    subtitle: 'Sports turf booking platform',
    summary: 'UI/UX for a sports turf booking platform — user flows, wireframes and Figma prototypes for finding turfs, checking slots and booking.',
    chips: ['Find → Slot → Book', 'Figma prototype'],
    tag: 'Featured project · UI/UX case study',
    fullTitle: 'Sportizee — Turf Booking Platform',
    role: 'UI/UX Designer',
    metrics: ['User flows', 'Wireframes', 'Interactive Figma prototype'],
    problem: 'Players need to find a nearby turf, see which slots are actually free and lock in a booking — without back-and-forth calls to the venue.',
    solution: 'Mapped the core journey (find a turf → check slots → book) as user flows, then designed wireframes and an interactive Figma prototype for every step.',
    outcome: 'A clickable, end-to-end booking prototype covering discovery, slot selection and booking confirmation.',
    stack: ['User Flows', 'Wireframing', 'Figma Prototyping', 'Mobile-First UI'],
  },
];

export const AI_LAB = {
  label: 'Case in focus',
  title: '3 bottlenecks, found and fixed before launch.',
  intro: 'Usability testing with accounting-firm users on **Integra Balance AI** uncovered three critical workflow problems. All three were resolved before release.',
  items: [
    {
      tag: 'Auto-categorisation',
      title: 'Black-box AI suggestions',
      problem: 'Accountants hesitated to accept AI transaction categories because they couldn’t see what each suggestion was based on.',
      solution: 'Review states that show the AI’s suggestion next to its source transaction, with inline approve/correct actions — so automated results are easy to **review, correct and trust**.',
    },
    {
      tag: 'Reconciliation',
      title: 'Context lost while matching',
      problem: 'Matching a bank line to its ledger entry meant jumping between screens and losing track of where you were.',
      solution: 'A **side-by-side review flow** that keeps the bank line and its suggested match on screen together while accountants confirm or fix it.',
    },
    {
      tag: 'Data extraction',
      title: 'Heavy, dense data tables',
      problem: 'High-density tables of extracted document data slowed first render and broke on smaller screens.',
      solution: 'Lazy loading and asset optimisation **cut initial page load by ~20%**, with responsive layouts tested on Chrome, Firefox, Safari and Edge.',
    },
  ],
};

export const PROCESS = [
  { step: '01', title: 'Discover & Brief', body: 'We talk through your users, business goals and constraints. I run research and map personas and user flows.' },
  { step: '02', title: 'Wireframes & Flows', body: 'Information architecture and low-fidelity wireframes, reviewed together before any pixels are polished.' },
  { step: '03', title: 'Prototype & Test', body: 'High-fidelity Figma prototypes on a reusable component system, validated with real users.' },
  { step: '04', title: 'Build & Handoff', body: 'Production-ready front-end, cross-browser and accessibility QA, and every source file handed over.' },
];

export type StoreItem = { badge: string; price: string; title: string; body: string; cta: string; prefill: string; dark?: boolean };

export const STORE = {
  label: 'Work with me',
  title: 'Fixed-price sprints, coded kits and 1:1 mentoring.',
  tabs: [
    {
      id: 'sprints',
      label: 'Sprints',
      items: [
        {
          badge: '48-hour turnaround',
          price: '₹18,000 / $299',
          title: 'Mobile & Tablet Responsiveness Rescue',
          body: 'I audit your broken mobile/tablet layouts (just like I did on *IAMS* and *MADISON*) and ship clean **Bootstrap 5 or Tailwind CSS** code tested across Chrome, Firefox, Safari and Edge.',
          cta: 'Book rescue sprint',
          prefill: "Hi Dharan, I'd like to book your 48-Hour Mobile Responsiveness Rescue Sprint for our website/app.",
        },
        {
          badge: 'Most popular · 2 weeks',
          price: '₹75,000 / $990',
          title: 'Zero-Handoff SaaS MVP Sprint',
          body: '5–8 core SaaS or AI dashboard screens designed in Figma with Auto Layout **and** delivered as production **HTML5 / Tailwind / React** components.',
          cta: 'Start a sprint',
          prefill: 'Hi Dharan, we want to book your 2-Week Zero-Handoff SaaS MVP UI Sprint (Figma + Production Code).',
          dark: true,
        },
        {
          badge: '5-day sprint',
          price: '₹25,000 / $399',
          title: 'Sub-2.5s WordPress & Conversion Overhaul',
          body: 'Lighthouse speed optimisation, script cleanup and above-the-fold UX redesign — modelled on *ExhaleLending* (<2.5s mobile load) and my +60s session-duration process.',
          cta: 'Request overhaul',
          prefill: "Hi Dharan, I'd like to book the Sub-2.5s WordPress & Conversion Speed Overhaul for our site.",
        },
      ] as StoreItem[],
    },
    {
      id: 'kits',
      label: 'Kits',
      items: [
        {
          badge: 'Figma + Tailwind code',
          price: '₹2,499 / $29',
          title: 'DG Hybrid Design System',
          body: 'Skip weeks of setup. A multi-variant Figma Auto Layout library with matching **HTML5 + Tailwind CSS** code and bonus SaaS dashboard widgets.',
          cta: 'Get the system',
          prefill: 'Hi Dharan, I want to purchase/access the DG Hybrid Design System (Figma + Tailwind Code Bundle).',
        },
        {
          badge: 'Dashboard kit',
          price: '₹1,999 / $25',
          title: 'SaaS & Fintech Dashboard Figma Kit',
          body: 'Data tables, review queues, filters and empty states for dense dashboards — patterns refined while designing AI bookkeeping and fintech products.',
          cta: 'Request the kit',
          prefill: "Hi Dharan, I'd like to get the SaaS & Fintech Dashboard Figma Kit.",
          dark: true,
        },
        {
          badge: 'Checklist + templates',
          price: 'Free / ₹499 Pro',
          title: 'Pre-Launch UX & Responsive QA Kit',
          body: 'The cross-browser and WCAG accessibility QA checklist I introduced to cut pre-launch defects and ship with zero layout bugs.',
          cta: 'Request checklist',
          prefill: 'Hi Dharan, please send me the Zero-Bug Pre-Launch UX & Responsive QA Checklist.',
        },
      ] as StoreItem[],
    },
    {
      id: 'mentorship',
      label: 'Mentoring',
      items: [
        {
          badge: '1:1 · 30 mins',
          price: '₹499',
          title: 'UX/UI Résumé & Portfolio Review',
          body: 'Live 1-on-1 review of your résumé and Behance/Figma case studies, with actionable edits to help you land interviews at SaaS and product companies.',
          cta: 'Book a review',
          prefill: "Hi Dharan, I'd like to book a 1:1 UX/UI Resume & Portfolio Review session (₹499).",
        },
        {
          badge: 'Coaching · 45 mins',
          price: '₹999',
          title: 'CSE → Design Engineer Roadmap',
          body: 'How I went from a B.E. in CSE to sole product designer who ships front-end code — plus a custom 60-day Figma + Tailwind + JS learning plan.',
          cta: 'Book a roadmap call',
          prefill: 'Hi Dharan, I want to book the 45-Min CSE to Design Engineer 1:1 Mentorship Session (₹999).',
          dark: true,
        },
        {
          badge: 'Colleges & teams · 3 hrs',
          price: 'Workshop',
          title: 'Live Bootcamp: Figma to Production Code',
          body: 'For engineering colleges across **Coimbatore, Erode & Chennai** or corporate design teams. Hands-on app design in Figma plus live Tailwind deployment.',
          cta: 'Invite me',
          prefill: "Hi Dharan, we'd love to invite you to host a 'Figma to Production Code' Workshop for our college/team.",
        },
      ] as StoreItem[],
    },
  ],
};

export const EXPERIENCE = [
  {
    period: 'Mar 2024 — Present',
    company: 'IGS AI Automation and AI India Pvt Ltd',
    place: 'Coimbatore',
    role: 'Product Designer (UI/UX & Front-End)',
    context: 'AI & RPA bookkeeping SaaS for accounting firms — transaction categorisation, bank reconciliation, document data extraction.',
    bullets: [
      '**End-to-end ownership:** The only designer for 2.5+ years — research, personas, user flows, wireframes, Figma prototypes, usability testing and front-end build.',
      '**Integra Balance AI:** Designed the dashboard from scratch, defining its visual language, Figma component library and interaction patterns, now used across every product module.',
      '**AI workflow UX:** Made auto-categorisation, reconciliation and data extraction results easy for accountants to review, correct and trust.',
      '**Usability testing:** Uncovered 3 critical workflow bottlenecks pre-launch with accounting-firm users; all 3 resolved before release.',
      '**~40% fewer revisions, ~20% faster load:** Shipped production-ready HTML5, CSS3 (Bootstrap 5) and JS from Figma, with lazy loading and asset optimisation.',
      '**Zero bugs post-launch:** No reported layout or accessibility bugs — built to WCAG, tested on Chrome, Firefox, Safari and Edge. Fixed 12+ responsiveness failures in IAMS.',
    ],
    ships: 'Integra Balance AI · IAMS',
  },
  {
    period: 'Sep 2021 — Feb 2024',
    company: 'App Innovation Technologies',
    place: 'Coimbatore',
    role: 'UI/UX & Web Designer, Front-End Developer',
    context: 'Digital agency delivering web design and development for 10+ clients — including capital raising (MADISON), mortgage lending (ExhaleLending), oil & gas logistics (Rigroutes) and e-commerce (Premiumsafetydocs).',
    bullets: [
      '**Client-facing design lead on 15+ projects:** Ran discovery, turned business needs into wireframes and clickable prototypes, and presented design rationale at each milestone.',
      '**+60s session duration:** Across 10 websites via A/B testing, image optimisation, render-blocking script fixes and mobile layout improvements (Google Analytics).',
      '**Team leadership:** Managed and mentored 2 junior designers, ran weekly design reviews, built a shared Figma library and a QA checklist that reduced pre-launch defects.',
      '**100% on-time:** Delivered 15+ WordPress builds (Elementor, Divi, WP Bakery) over 2.5 years.',
      '**E-commerce:** Designed and built WooCommerce checkout flows (Stripe, PayPal) for 3+ clients, plus annotated UI specs for custom plugins that cut back-and-forth with back-end developers.',
    ],
    ships: 'MADISON · ICS · Rigroutes · ExhaleLending · Premiumsafetydocs',
  },
];

export const SKILLS = [
  {
    group: 'Domain Knowledge',
    items: ['Bookkeeping & Accounting Workflows', 'Bank Reconciliation', 'Invoices, Bills & Credit Notes', 'QuickBooks Online / Desktop & Xero', 'Capital Raising (Reg D 506(c))', 'Mortgage Lending', 'Oilfield Route Logistics', 'Aviation Certification (TC / STC)', 'E-commerce Payments'],
  },
  {
    group: 'AI UX & Tools',
    items: ['Claude (AI-assisted coding, prototyping & POCs)', 'Human-AI Interaction', 'Designing for Automation', 'Trust & Explainability', 'Human-in-the-Loop Review'],
  },
  {
    group: 'UX & Product Design',
    items: ['Product Thinking', 'User Research', 'Personas', 'User Flows', 'Wireframing', 'Interactive Prototyping', 'Usability Testing', 'A/B Testing', 'Heuristic Evaluation', 'Information Architecture', 'Accessibility (WCAG)'],
  },
  {
    group: 'UI & Tools',
    items: ['Design Systems', 'Component Libraries', 'Dashboard & SaaS UI', 'Responsive & Mobile-First Design', 'Interaction Design', 'Figma (Auto Layout, Variants, Prototyping)', 'Adobe XD', 'Photoshop', 'Illustrator'],
  },
  {
    group: 'Front-End',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap 5', 'jQuery', 'Cross-Browser Testing', 'Performance Optimisation'],
  },
  {
    group: 'CMS & Analytics',
    items: ['WordPress', 'Elementor Pro', 'Divi', 'WP Bakery', 'WooCommerce', 'Stripe', 'PayPal', 'Git', 'Lighthouse', 'Google Analytics', 'cPanel', 'SQL', 'Agile', 'Stakeholder Management'],
  },
];

export const EDUCATION = {
  degree: 'B.E., Computer Science and Engineering (2020)',
  school: 'Velalar College of Engineering and Technology, Erode, Tamil Nadu',
  certifications: ['Foundations of User Experience (UX) Design — Google', 'Certified Web Designer — ETS Academy'],
};

export const CONTACT = {
  title: 'Let’s build something that ships.',
  body: 'Hiring a **Senior Product Designer**, an **AI & SaaS UX designer** or a **design engineer who ships front-end** — especially for **accounting, fintech or other data-heavy, regulated products** — in Coimbatore, Chennai, Bengaluru or remote? Tell me about it.',
  quickFill: [
    {
      label: 'Schedule an interview',
      text: 'Hi Dharan, we loved your portfolio and your work on Integra Balance AI. Are you available for a 20-minute introductory interview this week?',
    },
    {
      label: 'Senior product designer role',
      text: "Hi Dharan, we're hiring a Senior Product Designer for our SaaS platform, and your end-to-end research, Figma and usability testing track record is a great fit.",
    },
    {
      label: 'Design + front-end role',
      text: 'Hi Dharan, we need a hybrid UI/UX Designer & Front-End Developer who can ship Figma designs directly into clean HTML/CSS/React/Tailwind.',
    },
  ],
};
