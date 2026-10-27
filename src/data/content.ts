// All portfolio copy lives here. Text wrapped in **double asterisks** renders bold.
import type { Tone } from './tones';

export const PROFILE = {
  name: 'Dharan Gokul R',
  headline: 'UI/UX Designer · Product Designer · Front-End Developer',
  location: 'Coimbatore, Tamil Nadu',
  shortLocation: 'Coimbatore, IN',
  email: 'dharangokulcse143@gmail.com',
  phone: '+91 96889 44771',
  phoneHref: 'tel:+919688944771',
  linkedin: 'linkedin.com/in/dharangokul',
  linkedinHref: 'https://linkedin.com/in/dharangokul',
  website: 'dharangokuldesigner.netlify.app',
  websiteHref: 'https://dharangokuldesigner.netlify.app',
  resumeHref: '/Dharan_Gokul_UIUX_Designer_Resume.pdf',
  // Drop your own photo at public/dharan-portrait.jpg — a monogram shows until then.
  photo: '/dharan-portrait.jpg',
  formspree: 'https://formspree.io/f/xblypqon',
};

export const NAV_ITEMS = [
  { id: 'hero', label: '01. Who I Am', mobile: '01. Who I Am' },
  { id: 'what-i-did', label: '02. What I Did', mobile: '02. What I Did' },
  { id: 'projects', label: '03. Projects', mobile: '03. Shipped Projects' },
  { id: 'ai-lab', label: '04. AI UX Lab', mobile: '04. AI UX Fixes' },
  { id: 'services-store', label: '05. Work With Me', mobile: '05. Sprints, Kits & Mentorship' },
  { id: 'experience', label: '06. Career', mobile: '06. Career & Skills' },
];

export const TRACKED_SECTIONS = [...NAV_ITEMS.map((n) => n.id), 'contact'];

export const HERO = {
  eyebrow: '01 // WHO AM I?',
  eyebrowTail: "— HELLO, I'M DHARAN GOKUL R",
  intro:
    "Based in **Coimbatore, Tamil Nadu** with a **B.E. in Computer Science** and **Google UX certification**, I've spent **5+ years** designing and building **SaaS, AI, fintech and enterprise products**. Today I'm the **sole designer on an AI-powered bookkeeping SaaS**, owning the full cycle from user research and Figma prototyping to production-ready front-end code — so there's no handoff gap to lose quality in.",
  pillars: [
    {
      tag: 'ROLE 01 · UX & PRODUCT',
      tone: 'blue' as Tone,
      title: 'UX & Product Designer',
      body: 'User research, personas, user flows, usability & A/B testing, information architecture.',
    },
    {
      tag: 'ROLE 02 · UI & SYSTEMS',
      tone: 'indigo' as Tone,
      title: 'Design Systems',
      body: 'Figma Auto Layout & variants, component libraries, dashboard & SaaS UI, WCAG accessibility.',
    },
    {
      tag: 'ROLE 03 · PRODUCTION CODE',
      tone: 'emerald' as Tone,
      title: 'Front-End Dev',
      body: 'HTML5, CSS3, JavaScript, React, Tailwind CSS, Bootstrap 5 & WordPress.',
    },
  ],
  badgeTop: { label: 'SOLE PRODUCT DESIGNER', value: 'Integra Balance AI · SaaS' },
  badgeBottom: { label: 'PROVEN TRACK RECORD', value: '15+ Products Shipped End-to-End' },
  caption: 'B.E. CSE · Google UX Certified · 5+ Yrs Exp',
  stats: [
    { value: '5+ Yrs', label: 'Experience', className: 'text-blue-600' },
    { value: '~40%', label: 'Fewer Revisions', className: 'text-slate-950' },
    { value: '+60s', label: 'Session Duration', className: 'text-emerald-600' },
  ],
};

export const MARQUEE = [
  '★ UI/UX DESIGNER · PRODUCT DESIGNER · FRONT-END DEVELOPER',
  'USER RESEARCH → FIGMA PROTOTYPES → PRODUCTION HTML5 / CSS3 / JS / REACT',
  'DESIGN SYSTEMS · DASHBOARD & SAAS UI · WCAG ACCESSIBILITY',
  'TAILWIND CSS · BOOTSTRAP 5 · WORDPRESS · WOOCOMMERCE',
  'GOOGLE ANALYTICS · LIGHTHOUSE · A/B TESTING',
];

export const WHAT_I_DID = {
  eyebrow: '[ 02 // WHAT I DID — MY MEASURABLE IMPACT ACROSS 5+ YEARS ]',
  title: "I don't just hand over static mockups.",
  accent: 'Here is what I actually did:',
  guarantee: {
    title: "Dharan's Execution Guarantee",
    body: 'Research + Figma + Clean Front-End Code',
    proof: '✓ 0 Post-Launch Layout Bugs',
  },
  items: [
    {
      tag: '01 // AI SAAS OWNERSHIP',
      metric: '-20% Load',
      tone: 'blue' as Tone,
      title: 'Designed Integra Balance AI From Scratch',
      body: 'As the **only designer** at IGS AI Automation, I defined the dashboard’s visual language, **Figma component library** and interaction patterns — now used across every product module — and cut initial page load by **~20%** with lazy loading.',
    },
    {
      tag: '02 // ZERO HANDOFF GAP',
      metric: '-40% Cycles',
      tone: 'emerald' as Tone,
      dark: true,
      title: 'Eliminated Designer-to-Dev Friction',
      body: 'By shipping **production-ready HTML5, CSS3 (Bootstrap 5) and JavaScript** straight from my own Figma files, I cut designer-to-developer revision cycles by **~40%**.',
    },
    {
      tag: '03 // USER ENGAGEMENT',
      metric: '+60s Lift',
      tone: 'indigo' as Tone,
      title: 'Boosted Session Duration on 10 Sites',
      body: 'At App Innovation Technologies, A/B testing, image optimisation, render-blocking script fixes and mobile layout improvements raised average session duration by **60+ seconds across 10 websites** (validated in Google Analytics).',
    },
    {
      tag: '04 // LEGACY UI RESCUES',
      metric: '20+ Fixes',
      tone: 'purple' as Tone,
      title: 'Fixed Broken Responsiveness',
      body: 'Resolved **12+ responsiveness failures in IAMS** by rebuilding its UI in Bootstrap 5, and **8+ critical failures in MADISON** — taking reported UI errors to **zero** post-launch.',
    },
    {
      tag: '05 // CMS & E-COMMERCE',
      metric: '<2.5s Load',
      tone: 'amber' as Tone,
      title: '15+ WordPress & WooCommerce Builds',
      body: 'Delivered **15+ WordPress builds** (Elementor, Divi, WP Bakery) and **WooCommerce + Stripe/PayPal** checkouts — Premiumsafetydocs ran its first 50 transactions with zero support tickets; ExhaleLending loads in under 2.5s on mobile.',
    },
    {
      tag: '06 // TEAM LEADERSHIP',
      metric: '100% On-Time',
      tone: 'emerald' as Tone,
      title: 'Mentored Designers & Led Client Reviews',
      body: 'Managed and mentored **2 junior designers**, ran weekly design reviews, built a shared Figma component library, introduced a pre-launch QA checklist, and delivered on time for **2.5 years straight**.',
    },
  ],
};

export type Project = {
  id: string;
  num: string;
  cardTag: string;
  cardBadge: string;
  tone: Tone;
  title: string;
  subtitle: string;
  summary: string;
  chips: { label: string; tone: Tone }[];
  image: string;
  // Case study modal
  tag: string;
  fullTitle: string;
  role: string;
  metrics: string[];
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
};

const img = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PROJECTS: Project[] = [
  {
    id: 'integra',
    num: '01',
    cardTag: '01 // AI & RPA SAAS',
    cardBadge: 'SOLE DESIGNER + DEV',
    tone: 'blue',
    title: 'Integra Balance AI',
    subtitle: 'AI Bookkeeping SaaS for Accounting Firms',
    summary:
      'Designed the dashboard from scratch — visual language, Figma component library and interaction patterns — ran usability tests with accountants, and coded the HTML5 / Bootstrap 5 / JS front-end.',
    chips: [
      { label: '-20% Init Load', tone: 'emerald' },
      { label: '-40% Revision Cycles', tone: 'blue' },
    ],
    image: img('1551288049-bebda4e38f71', 1200),
    tag: '01 // MAR 2024 — PRESENT · IGS AI AUTOMATION',
    fullTitle: 'Integra Balance AI',
    role: 'Sole UI/UX Designer & Front-End Developer',
    metrics: ['~20% Faster Initial Load', '~40% Fewer Revision Cycles', '3 Critical Bottlenecks Fixed Pre-Launch', '4 Browsers Verified'],
    problem:
      'Accounting firms needed to review AI-driven transaction categorisation, bank reconciliation and document data extraction — dense, high-stakes data that automated results alone could not make trustworthy.',
    solution:
      'Owned the product end-to-end as the only designer: research, personas, user flows, wireframes, Figma prototypes and usability testing with accounting-firm users. Built a Figma component library now used across every module, then shipped the front-end myself in HTML5, CSS3 (Bootstrap 5) and JavaScript.',
    outcome:
      'Uncovered and resolved 3 critical workflow bottlenecks before release, cut designer-to-developer revision cycles by ~40%, reduced initial page load by ~20%, and launched with zero reported layout or accessibility bugs.',
    stack: ['User Research', 'Usability Testing', 'Figma Design System', 'HTML5 / CSS3', 'Bootstrap 5', 'JavaScript', 'WCAG'],
  },
  {
    id: 'iams',
    num: '02',
    cardTag: '02 // ENTERPRISE REBUILD',
    cardBadge: '12+ FAILURES FIXED',
    tone: 'purple',
    title: 'IAMS',
    subtitle: 'Legacy Application Responsive Rebuild',
    summary: 'Diagnosed 12+ responsiveness failures in a legacy application and rebuilt its UI from the ground up in Bootstrap 5.',
    chips: [
      { label: '12+ Failures Fixed', tone: 'emerald' },
      { label: 'Bootstrap 5 Rebuild', tone: 'purple' },
    ],
    image: img('1460925895917-afdab827c52f', 1200),
    tag: '02 // IGS AI AUTOMATION',
    fullTitle: 'IAMS — Legacy UI Rebuild',
    role: 'UI/UX Designer & Front-End Developer',
    metrics: ['12+ Responsiveness Failures Fixed', 'Bootstrap 5 Rebuild', 'Cross-Browser Tested'],
    problem: 'The legacy IAMS application broke across tablet and mobile viewports, with 12+ distinct responsiveness failures in its existing UI.',
    solution: 'Audited every breakpoint, then rebuilt the interface on a clean Bootstrap 5 grid and component set instead of patching the legacy CSS.',
    outcome: 'All 12+ responsiveness failures fixed, with a maintainable Bootstrap 5 codebase in place of the legacy layout.',
    stack: ['UX Audit', 'Bootstrap 5', 'Responsive Layout', 'Cross-Browser QA'],
  },
  {
    id: 'ics',
    num: '03',
    cardTag: '03 // MULTI-ROLE PRODUCT',
    cardBadge: 'ADMIN · STAFF · USER',
    tone: 'emerald',
    title: 'Interactive Control Systems',
    subtitle: '3 Role-Based Workflows',
    summary: 'Designed 3 role-based flows (Admin, Staff, User) and built the entire front-end — zero post-launch layout bugs.',
    chips: [
      { label: '3 Role-Based Flows', tone: 'emerald' },
      { label: '0 Layout Bugs', tone: 'blue' },
    ],
    image: img('1558655146-d09347e92766', 1200),
    tag: '03 // APP INNOVATION TECHNOLOGIES',
    fullTitle: 'Interactive Control Systems (ICS)',
    role: 'UI/UX Designer & Front-End Developer',
    metrics: ['3 Role-Based Flows', 'Entire Front-End Built', '0 Post-Launch Layout Bugs'],
    problem: 'Admins, staff and end users each needed different permissions and tasks, risking a cluttered interface with high cognitive load.',
    solution: 'Mapped separate role-based user flows and wireframes for Admin, Staff and User in Figma, then implemented the complete production front-end.',
    outcome: 'Shipped all three role experiences with zero post-launch layout bugs.',
    stack: ['Role-Based UX', 'User Flows', 'Interactive Prototyping', 'HTML5 / CSS3', 'JavaScript'],
  },
  {
    id: 'rigroutes',
    num: '04',
    cardTag: '04 // DUAL DELIVERY',
    cardBadge: '2 PRODUCTS · 1 TIMELINE',
    tone: 'amber',
    title: 'Rigroutes',
    subtitle: 'Marketing Site + Internal Web App',
    summary: 'Designed both the marketing site and the internal web app for a rig logistics platform within a single project timeline.',
    chips: [
      { label: 'Dual Product Ship', tone: 'amber' },
      { label: 'Shared Design Language', tone: 'emerald' },
    ],
    image: img('1486406146926-c627a92ad1ab', 1200),
    tag: '04 // APP INNOVATION TECHNOLOGIES',
    fullTitle: 'Rigroutes Logistics Platform',
    role: 'UI/UX Designer',
    metrics: ['2 Products Designed', '1 Project Timeline'],
    problem: 'A rig logistics platform needed a public marketing site and an internal operations web app — designed together, on one deadline.',
    solution: 'Built one shared Figma design language across the marketing funnel and the internal app so both products could be designed and reviewed in parallel.',
    outcome: 'Delivered both the marketing site and the internal web app within the same project timeline.',
    stack: ['Web App UI', 'Marketing Website', 'Figma Components', 'Responsive Design'],
  },
  {
    id: 'madison',
    num: '05',
    cardTag: '05 // FINTECH & SPEED',
    cardBadge: '<2.5S MOBILE LOAD',
    tone: 'rose',
    title: 'MADISON & ExhaleLending',
    subtitle: 'Capital-Raising & Mortgage Platforms',
    summary: 'Full UI redesign of the MADISON capital-raising platform (8+ critical fixes), plus the ExhaleLending mortgage site with lead capture under 2.5s mobile load.',
    chips: [
      { label: '8+ Critical Fixes', tone: 'emerald' },
      { label: '<2.5s Lighthouse', tone: 'rose' },
    ],
    image: img('1554224155-8d04cb21cd6c', 1200),
    tag: '05 // APP INNOVATION TECHNOLOGIES',
    fullTitle: 'MADISON & ExhaleLending',
    role: 'Web Designer & Front-End Developer',
    metrics: ['8+ Responsiveness Failures Fixed', '0 Reported UI Errors Post-Launch', '<2.5s Mobile Load (Lighthouse)'],
    problem: 'MADISON, a capital-raising platform, had 8+ critical responsiveness failures; ExhaleLending needed a mortgage site that captured leads and loaded fast on mobile.',
    solution: 'Redesigned the full MADISON UI and fixed every failing breakpoint. Built ExhaleLending with lead-capture forms and tuned assets and scripts against Lighthouse.',
    outcome: 'MADISON’s reported UI errors dropped to zero post-launch; ExhaleLending loads in under 2.5s on mobile.',
    stack: ['UI Redesign', 'Responsive Fixes', 'WordPress', 'Lead Capture', 'Lighthouse'],
  },
  {
    id: 'sportizee',
    num: '06',
    cardTag: '06 // FEATURED CASE STUDY',
    cardBadge: 'FIND · SLOT · BOOK',
    tone: 'sky',
    title: 'Sportizee',
    subtitle: 'Sports Turf Booking Platform',
    summary: 'UI/UX for a sports turf booking platform — user flows, wireframes and Figma prototypes for finding turfs, checking slots and booking.',
    chips: [
      { label: 'End-to-End Booking Flow', tone: 'sky' },
      { label: 'Figma Prototype', tone: 'blue' },
    ],
    image: img('1529900748604-07564a03e7a6', 1200),
    tag: '06 // FEATURED PROJECT · UI/UX CASE STUDY',
    fullTitle: 'Sportizee — Turf Booking Platform',
    role: 'UI/UX Designer',
    metrics: ['User Flows', 'Wireframes', 'Interactive Figma Prototype'],
    problem: 'Players need to find a nearby turf, see which slots are actually free and lock in a booking — without back-and-forth calls to the venue.',
    solution: 'Mapped the core journey (find a turf → check slots → book) as user flows, then designed wireframes and an interactive Figma prototype for every step.',
    outcome: 'A clickable, end-to-end booking prototype covering discovery, slot selection and booking confirmation.',
    stack: ['User Flows', 'Wireframing', 'Figma Prototyping', 'Mobile-First UI'],
  },
];

export const AI_LAB = {
  eyebrow: '[ 04 // CHAOS, THEN FORM · USABILITY TESTING ON AI WORKFLOWS ]',
  title: 'How I Fixed 3 Critical AI Bookkeeping Bottlenecks Before Launch',
  intro:
    'As the sphere field forms a heart in the background, see how usability testing with accounting-firm users on **Integra Balance AI** uncovered 3 critical workflow bottlenecks — all resolved before release.',
  items: [
    {
      tag: 'BOTTLENECK 01 · AUTO-CATEGORISATION',
      title: 'Black-Box AI Suggestions',
      problem: 'Accountants hesitated to accept AI transaction categories because they couldn’t see what each suggestion was based on.',
      solution: 'Designed review states that show the AI’s suggestion next to its source transaction, with inline approve/correct actions — so automated results are easy to **review, correct and trust**.',
    },
    {
      tag: 'BOTTLENECK 02 · RECONCILIATION',
      title: 'Context Lost While Matching',
      problem: 'Matching a bank line to its ledger entry meant jumping between screens and losing track of where you were.',
      solution: 'Reworked reconciliation into a **side-by-side review flow**, keeping the bank line and its suggested match on screen together while accountants confirm or fix it.',
    },
    {
      tag: 'BOTTLENECK 03 · DATA EXTRACTION',
      title: 'Heavy, Dense Data Tables',
      problem: 'High-density tables of extracted document data slowed first render and broke on smaller screens.',
      solution: 'Lazy loading and asset optimisation **cut initial page load by ~20%**, with WCAG-minded responsive layouts tested on Chrome, Firefox, Safari and Edge.',
    },
  ],
};

export type StoreItem = {
  badge: string;
  badgeTone: Tone;
  price: string;
  priceClass?: string;
  title: string;
  body: string;
  cta: string;
  prefill: string;
  dark?: boolean;
};

export const STORE = {
  eyebrow: '[ 05 // WORK WITH ME · FIXED-PRICE SPRINTS, CODED UI KITS & 1:1 MENTORSHIP ]',
  title: 'Book a UI Sprint, Grab a Coded Kit, or',
  accent: 'Learn From Me',
  accentTail: '1-on-1',
  tabs: [
    {
      id: 'sprints',
      label: '⚡ Fixed-Price Sprints',
      short: '⚡ Sprints',
      items: [
        {
          badge: '48-HOUR TURNAROUND',
          badgeTone: 'blue',
          price: '₹18,000 / $299',
          title: 'Mobile & Tablet Responsiveness Rescue',
          body: 'I audit your broken mobile/tablet layouts (just like I did on *IAMS* and *MADISON*) and ship clean **Bootstrap 5 or Tailwind CSS** code tested across Chrome, Firefox, Safari and Edge.',
          cta: 'Book 48-Hr Rescue Sprint →',
          prefill: "Hi Dharan, I'd like to book your 48-Hour Mobile Responsiveness Rescue Sprint for our website/app.",
        },
        {
          badge: 'MOST POPULAR · 2 WEEKS',
          badgeTone: 'emerald',
          price: '₹75,000 / $990',
          priceClass: 'text-sky-400',
          title: 'Zero-Handoff SaaS MVP Sprint (Figma → Code)',
          body: '5–8 core SaaS or AI dashboard screens designed in Figma with Auto Layout AND delivered as production **HTML5 / Tailwind / React** components — the same workflow that cut revision cycles by ~40%.',
          cta: 'Start Zero-Handoff Sprint →',
          prefill: 'Hi Dharan, we want to book your 2-Week Zero-Handoff SaaS MVP UI Sprint (Figma + Production Code).',
          dark: true,
        },
        {
          badge: '5-DAY SPEED SPRINT',
          badgeTone: 'amber',
          price: '₹25,000 / $399',
          title: 'Sub-2.5s WordPress & Conversion Overhaul',
          body: 'Lighthouse speed optimisation, script cleanup and above-the-fold UX redesign — modelled on *ExhaleLending* (<2.5s mobile load) and my +60s session-duration process.',
          cta: 'Request Speed Overhaul →',
          prefill: "Hi Dharan, I'd like to book the Sub-2.5s WordPress & Conversion Speed Overhaul for our site.",
        },
      ] as StoreItem[],
    },
    {
      id: 'kits',
      label: '📦 Figma + Code Kits',
      short: '📦 Kits',
      items: [
        {
          badge: 'FIGMA + TAILWIND CODE',
          badgeTone: 'indigo',
          price: '₹2,499 / $29',
          title: 'DG Hybrid Design System',
          body: 'Skip weeks of setup. A multi-variant Figma Auto Layout library with matching **HTML5 + Tailwind CSS** code and bonus SaaS dashboard widgets.',
          cta: 'Get Coded Design System →',
          prefill: 'Hi Dharan, I want to purchase/access the DG Hybrid Design System (Figma + Tailwind Code Bundle).',
        },
        {
          badge: 'SAAS DASHBOARD KIT',
          badgeTone: 'emerald',
          price: '₹1,999 / $25',
          title: 'SaaS & Fintech Dashboard Figma Kit',
          body: 'Data tables, review queues, filters and empty states for dense dashboards — patterns refined while designing AI bookkeeping and fintech products.',
          cta: 'Request Dashboard Kit →',
          prefill: "Hi Dharan, I'd like to get the SaaS & Fintech Dashboard Figma Kit.",
        },
        {
          badge: 'CHECKLIST + TEMPLATES',
          badgeTone: 'purple',
          price: 'FREE / ₹499 PRO',
          priceClass: 'text-emerald-700',
          title: 'Zero-Bug Pre-Launch UX & Responsive QA Kit',
          body: 'The cross-browser (Chrome, Firefox, Safari, Edge) and WCAG accessibility QA checklist I introduced to cut pre-launch defects and ship with zero layout bugs.',
          cta: 'Request QA Checklist →',
          prefill: 'Hi Dharan, please send me the Zero-Bug Pre-Launch UX & Responsive QA Checklist.',
        },
      ] as StoreItem[],
    },
    {
      id: 'mentorship',
      label: '🎓 1:1 Mentorship',
      short: '🎓 Mentoring',
      items: [
        {
          badge: '1:1 SESSION · 30 MINS',
          badgeTone: 'blue',
          price: '₹499',
          title: 'UX/UI Resume & Portfolio Roast',
          body: 'Live 1-on-1 review of your resume and Behance/Figma case studies, with actionable edits to help you land interviews at SaaS and product companies.',
          cta: 'Book 1:1 Portfolio Review →',
          prefill: "Hi Dharan, I'd like to book a 1:1 UX/UI Resume & Portfolio Roast session (₹499).",
        },
        {
          badge: 'CAREER COACHING · 45 MINS',
          badgeTone: 'emerald',
          price: '₹999',
          title: 'CSE → Design Engineer Roadmap',
          body: 'How I went from a B.E. in CSE to sole product designer who ships front-end code — plus a custom 60-day Figma + Tailwind + JS learning plan.',
          cta: 'Book 1:1 Career Roadmap →',
          prefill: 'Hi Dharan, I want to book the 45-Min CSE to Design Engineer 1:1 Mentorship Session (₹999).',
        },
        {
          badge: 'COLLEGES & TEAMS · 3 HRS',
          badgeTone: 'amber',
          price: 'WORKSHOP',
          priceClass: 'text-sky-400',
          title: 'Live Bootcamp: Figma to Production Code',
          body: 'For engineering colleges across **Coimbatore, Erode & Chennai** or corporate design teams. Hands-on app design in Figma plus live Tailwind deployment.',
          cta: 'Invite for Workshop →',
          prefill: "Hi Dharan, we'd love to invite you to host a 'Figma to Production Code' Workshop for our college/team.",
          dark: true,
        },
      ] as StoreItem[],
    },
  ],
};

export const EXPERIENCE = [
  {
    period: 'MAR 2024 — PRESENT',
    periodClass: 'bg-blue-600',
    company: 'IGS AI AUTOMATION AND AI INDIA PVT LTD · COIMBATORE',
    role: 'UI/UX Designer & Front-End Developer',
    context: 'AI & RPA bookkeeping SaaS for accounting firms — transaction categorisation, bank reconciliation, document data extraction.',
    bullets: [
      '**End-to-end ownership:** The only designer for 2.5+ years — research, personas, user flows, wireframes, Figma prototypes, usability testing and front-end build.',
      '**Integra Balance AI:** Designed the dashboard from scratch, defining its visual language, Figma component library and interaction patterns, now used across every product module.',
      '**AI workflow UX:** Made auto-categorisation, reconciliation and data extraction results easy for accountants to review, correct and trust.',
      '**Usability testing:** Uncovered 3 critical workflow bottlenecks pre-launch with accounting-firm users; all 3 resolved before release.',
      '**~40% fewer revisions, ~20% faster load:** Shipped production-ready HTML5, CSS3 (Bootstrap 5) and JS from Figma, with lazy loading and asset optimisation.',
      '**Zero bugs post-launch:** No reported layout or accessibility bugs — built to WCAG, tested on Chrome, Firefox, Safari and Edge. Fixed 12+ responsiveness failures in IAMS.',
    ],
    footer: 'KEY SHIPS: INTEGRA BALANCE AI · IAMS',
    footerClass: 'text-blue-700',
  },
  {
    period: 'SEP 2021 — FEB 2024',
    periodClass: 'bg-emerald-600',
    company: 'APP INNOVATION TECHNOLOGIES · COIMBATORE',
    role: 'Web Designer & Front-End Developer',
    context: 'Digital agency delivering web design and development for 10+ clients.',
    bullets: [
      '**Client-facing design lead on 15+ projects:** Ran discovery, turned business needs into wireframes and clickable prototypes, and presented design rationale at each milestone.',
      '**+60s session duration:** Across 10 websites via A/B testing, image optimisation, render-blocking script fixes and mobile layout improvements (Google Analytics).',
      '**Team leadership:** Managed and mentored 2 junior designers, ran weekly design reviews, built a shared Figma library and a QA checklist that reduced pre-launch defects.',
      '**100% on-time:** Delivered 15+ WordPress builds (Elementor, Divi, WP Bakery) over 2.5 years.',
      '**E-commerce:** Designed and built WooCommerce checkout flows (Stripe, PayPal) for 3+ clients, plus annotated UI specs for custom plugins that cut back-and-forth with back-end developers.',
    ],
    footer: 'KEY SHIPS: MADISON · ICS · RIGROUTES · EXHALELENDING · PREMIUMSAFETYDOCS',
    footerClass: 'text-emerald-700',
  },
];

export const SKILLS = [
  {
    group: 'UX & Product Design',
    items: ['User Research', 'Personas', 'User Flows', 'Wireframing', 'Interactive Prototyping', 'Usability Testing', 'A/B Testing', 'Heuristic Evaluation', 'Information Architecture', 'Design Thinking', 'Accessibility (WCAG)'],
  },
  {
    group: 'UI & Tools',
    items: ['Design Systems', 'Component Libraries', 'Dashboard & SaaS UI', 'Responsive & Mobile-First', 'Interaction Design', 'Figma', 'Adobe XD', 'Photoshop', 'Illustrator'],
  },
  {
    group: 'Front-End',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap 5', 'jQuery', 'Cross-Browser Testing', 'Performance Optimisation'],
  },
  {
    group: 'CMS & Analytics',
    items: ['WordPress', 'Elementor Pro', 'Divi', 'WP Bakery', 'WooCommerce', 'Stripe', 'PayPal', 'Git', 'Lighthouse', 'Google Analytics', 'cPanel', 'SQL'],
  },
  {
    group: 'Collaboration',
    items: ['Agile', 'Stakeholder Management', 'Requirements Gathering', 'Client Presentations', 'Team Leadership', 'Mentoring'],
  },
];

export const EDUCATION = {
  degree: 'B.E. in Computer Science & Engineering (2020) — Velalar College of Engineering and Technology, Erode',
  certifications: [
    { label: '✓ Foundations of UX Design — Google', tone: 'blue' as Tone },
    { label: '✓ Certified Web Designer — ETS Academy', tone: 'emerald' as Tone },
  ],
};

export const CONTACT = {
  title: "Let's build your next product with",
  accent: 'zero handoff friction.',
  body: 'Whether you need a **UI/UX Designer**, a **Product Designer**, or a **Front-End Developer who designs** — in Coimbatore, Chennai, Bengaluru, or remote — let’s talk.',
  quickFill: [
    {
      label: '+ Schedule Interview',
      text: 'Hi Dharan, we loved your portfolio and your work on Integra Balance AI. Are you available for a 20-minute introductory interview this week?',
    },
    {
      label: '+ Product Designer Role',
      text: "Hi Dharan, we're hiring a UI/UX / Product Designer for our SaaS platform, and your end-to-end research, Figma and usability testing track record is a great fit.",
    },
    {
      label: '+ Hybrid UI/Front-End Role',
      text: 'Hi Dharan, we need a hybrid UI/UX Designer & Front-End Developer who can ship Figma designs directly into clean HTML/CSS/React/Tailwind.',
    },
  ],
};

export const PALETTES = [
  { color: '#2563EB', name: 'Studio Cobalt & Alabaster (Default)', desc: 'High-contrast enterprise blue & pearl' },
  { color: '#10B981', name: 'Fintech Emerald & Mint', desc: 'Calibrated emerald spheres with optical glass' },
  { color: '#6366F1', name: 'AI Indigo & Lavender', desc: 'Deep violet-indigo tuned for SaaS clarity' },
  { color: '#0EA5E9', name: 'Arctic Cyan & Crystal', desc: 'Pure optical glass & ice sky' },
];

export const LOOKS = [
  { id: 'cobalt', label: 'Cobalt Glow' },
  { id: 'warm', label: 'Warm Gold' },
  { id: 'mono', label: 'B&W Editorial' },
  { id: 'original', label: 'Pure White' },
];
