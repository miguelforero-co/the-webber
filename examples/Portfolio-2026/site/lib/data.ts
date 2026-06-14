// Content model for the System. Real where real, mock where mock (NDA-safe).
// Sources: about-source.md (LinkedIn + Dribbble, real).

export type Mode = 'design' | 'builder' | 'personal';

export const MODES: { id: Mode; label: string; signal: string; ground: string; blurb: string }[] = [
  { id: 'design', label: 'Design', signal: '#2d5bff', ground: '#edeef0', blurb: 'Product & UX work — marketplaces, systems, scale.' },
  { id: 'builder', label: 'Builder', signal: '#e0457b', ground: '#f1ecea', blurb: 'Things I build with AI — live tools, frameworks, experiments.' },
  { id: 'personal', label: 'Personal', signal: '#f2603f', ground: '#f1ede8', blurb: 'Off the clock — sound, reading, the rest of me.' },
];

export type Project = {
  id: string;
  mode: Mode;
  title: string;
  role: string;
  year: string;
  blurb: string;
  accent: string;       // per-project hue (Design)
  tags: string[];
  body: string[];       // case text (small column)
  shots: number;        // placeholder image count for the window's scroll stack
  live?: string;        // builder apps may be live
  status?: string;
};

export const PROJECTS: Project[] = [
  // ---- DESIGN (mock NDA-safe + real studio/dribbble) ----
  {
    id: 'meli-cbt', mode: 'design', title: 'Cross-Border Trade', role: 'UX Design Project Leader · Mercado Libre',
    year: '2025—', accent: '#2d5bff', tags: ['Marketplace', 'Lead', 'Systems'],
    blurb: 'Leading the cross-border buying experience for Latin America’s largest marketplace.',
    body: [
      'Mercado Libre moves cross-border commerce for a continent. I lead the experience for how buyers discover, trust and receive products shipped from abroad.',
      'The work spans the funnel — discovery, product, checkout, post-purchase tracking — held together by one system so a shopper never feels the seams between local and imported.',
      'Mock case for the portfolio; real artifacts under NDA.',
    ], shots: 6,
  },
  {
    id: 'meli-catalog', mode: 'design', title: 'Catalog · Brand Central', role: 'UX Design Project Leader · Mercado Libre',
    year: '2024—25', accent: '#1f7a5a', tags: ['Catalog', 'B2B', 'Tooling'],
    blurb: 'The tools brands use to govern how their products appear across the marketplace.',
    body: [
      'Brand Central is where brands curate, correct and protect their catalog presence at marketplace scale — millions of listings, one source of truth.',
      'I led the design of the governance tools: bulk editing, content health, and the review flows that keep the catalog trustworthy.',
      'Mock case; real artifacts under NDA.',
    ], shots: 5,
  },
  {
    id: 'liftit', mode: 'design', title: 'Liftit', role: 'Design Lead', year: '2018—19', accent: '#e8a13a',
    tags: ['Logistics', 'Design system', '0→1'],
    blurb: 'Built the design team and the first design system for a LatAm logistics platform.',
    body: [
      'Liftit moved freight across Latin America. I built the design team from scratch and shipped the first design system spanning shipper, driver and ops products.',
      'Map-based tracking, dispatch tooling, and the patterns that let three product teams move in one voice.',
    ], shots: 5,
  },
  {
    id: 'commure', mode: 'design', title: 'Commure', role: 'Senior Product Designer', year: '2020—21', accent: '#3a7bd5',
    tags: ['Health', 'Platform'],
    blurb: 'Healthcare developer platform, San Francisco.',
    body: ['Designed clinician-facing and developer-facing surfaces for a healthcare platform reimagining how care software gets built.'], shots: 4,
  },
  {
    id: 'studio', mode: 'design', title: 'Studio sites', role: 'Designer & builder', year: '2026', accent: '#7a3df0',
    tags: ['E-commerce', 'Brand', 'Build'],
    blurb: 'Sites designed and built end-to-end — brand, motion, commerce.',
    body: ['A set of sites taken from brief to ship — identity, motion language, storefront. Designed and coded by the same hands.'], shots: 5,
  },

  // ---- BUILDER (real + placeholders) ----
  {
    id: 'dock', mode: 'builder', title: 'Dock', role: 'Designer & builder', year: '2026', accent: '#e0457b',
    tags: ['Voice', 'AI', 'macOS'], live: '#', status: 'Live',
    blurb: 'Voice transcription that lives in your dock — speak, it writes.',
    body: [
      'Dock is a voice-to-text tool I designed and built: hold a key, talk, and clean text lands wherever your cursor is.',
      'Real-time transcription, on-device feel, an interface that disappears until you need it.',
    ], shots: 5,
  },
  {
    id: 'scribe', mode: 'builder', title: 'Transcribe', role: 'Designer & builder', year: '2026', accent: '#c0457b',
    tags: ['Audio', 'AI'], status: 'Live',
    blurb: 'Long-form audio → structured, searchable notes.',
    body: ['A transcription tool for meetings and interviews — diarized, summarized, and searchable, with an editing surface that respects the source.'], shots: 4,
  },
  { id: 'lab-03', mode: 'builder', title: 'Framework · 03', role: 'In progress', year: '2026', accent: '#9b4dd6', tags: ['Framework'], status: 'Building', blurb: 'A framework I’m building — soon.', body: ['Placeholder for a build in progress.'], shots: 3 },
  { id: 'lab-04', mode: 'builder', title: 'Agent · 04', role: 'In progress', year: '2026', accent: '#4d7dd6', tags: ['Agents'], status: 'Building', blurb: 'An agentic experiment — soon.', body: ['Placeholder for a build in progress.'], shots: 3 },
  { id: 'lab-05', mode: 'builder', title: 'Tool · 05', role: 'In progress', year: '2026', accent: '#46b08a', tags: ['Tooling'], status: 'Building', blurb: 'A small sharp tool — soon.', body: ['Placeholder for a build in progress.'], shots: 3 },
  { id: 'lab-06', mode: 'builder', title: 'Toy · 06', role: 'In progress', year: '2026', accent: '#e0457b', tags: ['Experiment'], status: 'Building', blurb: 'Something playful — soon.', body: ['Placeholder for a build in progress.'], shots: 3 },

  // ---- PERSONAL ----
  { id: 'sound', mode: 'personal', title: 'Now playing', role: 'Sound', year: '∞', accent: '#f2603f', tags: ['Playlist'], blurb: 'What’s in my ears while I work.', body: ['A rotating playlist — the soundtrack to the building.'], shots: 3 },
  { id: 'reading', mode: 'personal', title: 'Reading', role: 'Words', year: '∞', accent: '#e08a3f', tags: ['Books'], blurb: 'What I’m reading and re-reading.', body: ['Design, systems, fiction, and the occasional manual.'], shots: 3 },
  { id: 'huella', mode: 'personal', title: 'Huella Roja', role: 'Volunteer · 13 yrs', year: '2013—', accent: '#f2603f', tags: ['Animals'], blurb: 'Animal welfare — the longest project of all.', body: ['Thirteen years volunteering for animal welfare with Fundación Huella Roja. The work I’m proudest of and talk about least.'], shots: 3 },
];

export const PROFILE = {
  name: 'Miguel Forero',
  role: 'Product designer & AI builder',
  headline: 'UX Design Lead @ Mercado Libre · AI Builder',
  location: 'Bogotá, Colombia',
  bio: 'A product designer with 7+ years building scalable products in marketplaces, health and transportation — and a builder who ships the things he designs. Former founder; led design and engineering teams across the globe.',
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/emeforero' },
    { label: 'Dribbble', href: 'https://dribbble.com/emeforero' },
    { label: 'Email', href: 'mailto:hello@miguelforero.co' },
  ],
};
