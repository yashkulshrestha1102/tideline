// ------------------------------------------------------------
// All website copy lives here — edit text without touching components.
// ------------------------------------------------------------

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; items: NavLink[] };

export const brand = {
  name: 'Raisedesk',
  company: 'Businezexcellence StartX LLP',
};

export const navGroups: NavGroup[] = [
  {
    label: 'The Platform',
    items: [
      { label: 'How it works', href: '/platform#how-it-works' },
      { label: 'AI matching', href: '/platform#ai-matching' },
      { label: 'Security', href: '/platform#security' },
    ],
  },
  {
    label: 'For Founders',
    items: [
      { label: 'Overview', href: '/founders' },
      { label: 'Pitch room', href: '/founders#pitch-room' },
      { label: 'Data room', href: '/founders#data-room' },
      { label: 'Deal support', href: '/deal-support' },
      { label: 'Free tools', href: '/tools' },
    ],
  },
  {
    label: 'For Investors',
    items: [
      { label: 'Overview', href: '/investors' },
      { label: 'Curated deal flow', href: '/investors#deal-flow' },
      { label: 'Thesis matching', href: '/investors#thesis' },
      { label: 'Due diligence', href: '/investors#diligence' },
      { label: 'Investor fit score', href: '/tools/investor-fit' },
    ],
  },
  {
    label: 'Insights',
    items: [
      { label: 'Founder guides', href: '/insights' },
      { label: 'Free tools', href: '/tools' },
      { label: 'About us', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const footerGroups: NavGroup[] = [
  {
    label: 'Platform',
    items: [
      { label: 'How it works', href: '/platform' },
      { label: 'AI matching', href: '/platform#ai-matching' },
      { label: 'Security', href: '/platform#security' },
    ],
  },
  {
    label: 'Solutions',
    items: [
      { label: 'For founders', href: '/founders' },
      { label: 'Deal support', href: '/deal-support' },
      { label: 'Free tools', href: '/tools' },
      { label: 'For investors', href: '/investors' },
      { label: 'Get matched', href: '/get-matched' },
    ],
  },
  {
    label: 'Company',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Insights', href: '/insights' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    label: 'Resources',
    items: [
      { label: 'Founder guides', href: '/insights' },
      { label: 'DPDPA compliance hub', href: 'https://dpdpa.businezexcellence.com/' },
      { label: 'DPDP Act explained', href: 'https://dpdpa.businezexcellence.com/provisions' },
      { label: 'DPDP Rules, 2025', href: 'https://dpdpa.businezexcellence.com/dpdp-rules' },
      { label: 'DPDP for startups', href: 'https://dpdpa.businezexcellence.com/insight/dpdp-compliance-startups-smes' },
      { label: 'DPDP readiness scorecard', href: 'https://dpdpa.businezexcellence.com/scorecard' },
      { label: 'DPDP document generator', href: 'https://dpdpa.businezexcellence.com/generator' },
      { label: 'Free DPDP Act course', href: 'https://dpdpa.businezexcellence.com/certificate-course' },
    ],
  },
  {
    label: 'Legal',
    items: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Consent notice', href: '/consent-notice' },
      { label: 'Your data rights', href: '/your-rights' },
      { label: 'Grievance officer', href: '/your-rights#grievance' },
      { label: 'Terms of use', href: '/terms' },
    ],
  },
];

export const hero = {
  eyebrow: 'Now in early access',
  titleLine1: 'Capital finds',
  titleLine2Plain: 'its',
  titleLine2Italic: 'direction',
  subtitle: 'Connect ambitious founders with aligned investors through the power of AI.',
  primaryCta: { label: 'Find your match', href: '/get-matched' },
  secondaryCta: { label: 'Explore the process', href: '#journey' },
  investorFit: 94,
};

// Facts about how Raisedesk works (no usage numbers until they are real).
export const stats = [
  { icon: 'founders', value: 4, suffix: '', label: 'short steps to apply' },
  { icon: 'globe', value: 5, suffix: '', label: 'fit factors in every score' },
  { icon: 'handshake', value: 100, suffix: '%', label: 'opt-in introductions' },
] as const;

export const journey = {
  eyebrow: 'Our Journey',
  titleParts: ['A clearer path from ', 'idea', ' to ', 'investment'],
  steps: [
    { icon: 'bulb', href: '/get-matched', title: 'Define', text: ['Share your vision and', 'build your founder profile.'] },
    { icon: 'search', href: '/tools/investor-fit', title: 'Discover', text: ['Let our AI find the most', 'relevant investors for you.'] },
    { icon: 'people', href: '/platform#how-it-works', title: 'Connect', text: ['Engage with aligned', 'investors securely.'] },
    { icon: 'growth', href: '/tools', title: 'Grow', text: ['Track progress and', 'unlock new opportunities.'] },
  ],
} as const;

// ---------------- Step 2 ----------------

export const marqueeRows = [
  {
    direction: 'left',
    variant: 'solid',
    items: ['AI matching', 'Warm introductions', 'Pitch rooms', 'Data rooms', 'Due diligence'],
  },
  {
    direction: 'right',
    variant: 'outline',
    items: ['Founders', 'Angel investors', 'Venture funds', 'Family offices', 'Corporate VCs'],
  },
] as const;

export const statement = {
  eyebrow: 'Why Raisedesk',
  // Words wrapped in *asterisks* get the sea-green accent
  text: 'Most founders spend months chasing investors who were never a fit. Raisedesk reads your company the way an investor would — and points you to the *capital* *already* *looking* *for* *you.*',
};

export const aiMatching = {
  eyebrow: 'AI Matching',
  // *word* = italic sea-green
  title: 'A match score you can *actually* *read.*',
  text: 'No black box. Every recommendation breaks down into the factors investors care about, so you know exactly why a fund fits — and what to sharpen before you pitch.',
  points: [
    'Thesis-level matching, not keyword filters',
    'ESG and impact goals weighted into every score',
    'Scores refresh automatically as your metrics grow',
    'Warm, double opt-in introductions — never cold emails',
  ],
  cta: { label: 'See your matches', href: '/get-matched' },
  sample: {
    initial: 'E',
    name: 'Example Ventures',
    meta: 'Seed – Series A · Climate, Fintech',
    score: 91,
    factors: [
      { label: 'Stage fit', value: 96 },
      { label: 'Sector thesis', value: 92 },
      { label: 'Ticket size', value: 88 },
      { label: 'Geography', value: 85 },
      { label: 'ESG alignment', value: 84 },
    ],
    why: 'Illustration: a fund that backs climate-fintech at seed and prefers founder-led B2B models with early revenue.',
  },
  chips: ['Thesis match', 'ESG aligned', 'Intro ready'],
};

// ---------------- Step 3: rest of the home page ----------------

export const audience = {
  eyebrow: 'Built for both sides',
  title: 'One platform. *Two* *sides* of every round.',
  founders: {
    tag: 'For founders',
    title: 'Spend your weeks building, *not* *chasing.*',
    text: 'One profile replaces a hundred cold emails. Get a ranked shortlist, warm intros and a pitch room that tells you what landed.',
    points: ['A ranked, explainable investor shortlist', 'Warm, double opt-in introductions', 'Reviewed by people, not just software'],
    cta: { label: 'Start as a founder', href: '/founders' },
  },
  investors: {
    tag: 'For investors',
    title: 'Deal flow that already *fits* *your* *thesis.*',
    text: 'Pre-screened startups scored against your stage, sector and ticket size — with diligence-ready data rooms from day one.',
    points: ['Thesis-matched startups, not noise', 'Structured, comparable company profiles', 'Diligence tracking in one place'],
    cta: { label: 'Join as an investor', href: '/investors' },
  },
};

// Services by the Businezexcellence team once an investor is interested.
export const dealSupport = {
  eyebrow: 'Businezexcellence makes founders’ life easy',
  title: 'We handle the *deal* *work.* You keep *building.*',
  text: 'Raisedesk is backed by the corporate law and company secretarial team at Businezexcellence StartX LLP. When an investor says yes, we stay with you through the conversations, the paperwork and the closing.',
  items: [
    {
      icon: 'handshake',
      href: '/deal-support#transaction-support',
      title: 'Transaction support',
      text: 'From term sheet to money in the bank: closing checklists, board and shareholder approvals, share allotment, and the ROC and FEMA filings, coordinated end to end.',
    },
    {
      icon: 'chat',
      href: '/deal-support#investor-discussions',
      title: 'Discussions with investors',
      text: 'We prepare you for every investor conversation, join the calls with you, keep a record of what was agreed and follow up so nothing slips.',
    },
    {
      icon: 'doc',
      href: '/deal-support#sha-review',
      title: 'Shareholders’ agreement review',
      text: 'Clause-by-clause review of the term sheet, SHA and SSA: valuation, liquidation preference, anti-dilution, board seats, vesting, drag and tag. Explained in plain language before you sign.',
    },
    {
      icon: 'phone',
      href: '/deal-support#calls-on-your-behalf',
      title: 'Calls on your behalf',
      text: 'With your written authority, we take diligence and coordination calls with investors, their lawyers and auditors, and report back to you after each one.',
    },
  ],
  note: 'Deal support is provided by Businezexcellence StartX LLP under a separate written engagement that sets out the scope and fees. It is legal and company secretarial support, not investment advice.',
  primary: { label: 'Talk to us about your round', href: '/contact?topic=Deal%20support' },
  secondary: { label: 'How deal support works', href: '/deal-support' },
} as const;

export const toolkit = {
  eyebrow: 'The founder toolkit',
  title: 'Everything the raise needs, *nothing* *it* *doesn’t.*',
  text: 'Start with our free tools today. The full workspace versions roll out to early-access members first.',
  items: [
    { icon: 'video', href: '/tools/pitch-deck-checklist', title: 'Virtual pitch room', text: 'Interactive slides, live Q&A and page-by-page engagement analytics after every session.', tone: 'dark' },
    { icon: 'lock', href: '/tools/data-room-checklist', title: 'Secure data room', text: 'Permissioned documents with watermarking, access logs and a real-time diligence checklist.', tone: 'light' },
    { icon: 'drop', href: '/tools/runway-calculator', title: 'Burn-rate analyzer', text: 'Runway, unit economics and the exact month you need the round to close.', tone: 'teal' },
    { icon: 'leaf', href: '/tools/esg-tracker', title: 'Impact & ESG tracker', text: 'Report the sustainability metrics investors increasingly ask for.', tone: 'dark' },
  ],
} as const;

// Success stories: add real, approved quotes here once you have them, then put
// <Stories /> back on the home page. Never publish invented quotes.
export const stories = {
  eyebrow: 'Success stories',
  title: 'Rounds that found their *direction.*',
  items: [] as { quote: string; name: string; role: string; result: string }[],
};

export const faq = {
  eyebrow: 'Questions',
  title: 'Before you *dive* *in.*',
  items: [
    { q: 'How does the AI decide which investors fit me?', a: 'It compares your profile — stage, sector, traction, round size, geography and impact goals — against each investor’s stated thesis and past deals, then shows the score and the reasons behind it.' },
    { q: 'How quickly will I see my first matches?', a: 'Raisedesk is in early access. Our team reviews every profile personally and emails you a ranked shortlist with the reasons behind each match. We will tell you when to expect it after you apply.' },
    { q: 'Can you help after an investor says yes?', a: 'Yes. The Businezexcellence StartX LLP team can support the whole transaction: investor discussions, reviewing the term sheet and shareholders’ agreement, taking coordination calls on your behalf, and the filings needed to close. This is a separate engagement with its own scope and fees.' },
    { q: 'What does it cost?', a: 'Matching and introductions are free during early access. Deal support (transaction work, SHA review, investor calls) is quoted separately before you engage us, and nobody is charged without agreeing to it first.' },
    { q: 'Are introductions really warm?', a: 'Yes. Investors opt in after seeing your summary, so every introduction starts with mutual interest rather than a cold email.' },
    { q: 'Who sees my information?', a: 'Only the Raisedesk team, to prepare your matches. Investors see your details only after you approve an introduction. You can ask us to correct or delete your data, or withdraw consent, at any time on the Your data rights page.' },
  ],
};

export const ctaBand = {
  title: 'Let the right capital *find* *you.*',
  text: 'Apply for early access in four short steps. Our team reviews every profile and emails you your shortlist.',
  primary: { label: 'Apply for early access', href: '/get-matched' },
  secondary: { label: 'Talk to our team', href: '/contact' },
};

// ---------------- Effects ----------------
export const effects = {
  waterRipple: true, // water ripple under the cursor — always on
  waterRippleStyle: 'realistic' as 'realistic' | 'rings', // 'realistic' = WebGL water, 'rings' = simple circles
  designerCursor: true, // dot + gliding circle cursor (desktop only)
};
