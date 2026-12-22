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
      { label: 'DPDP readiness scorecard', href: 'https://dpdpa.businezexcellence.com/scorecard' },
      { label: 'Free DPDP Act course', href: 'https://dpdpa.businezexcellence.com/certificate-course' },
      { label: 'DPDP document generator', href: 'https://dpdpa.businezexcellence.com/generator' },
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
  eyebrow: 'Early access · India',
  titleLine1: 'The right investors',
  titleLine2: 'for your round',
  subtitle:
    'Tell us about your startup in four short steps. Our team matches you with Indian angels and funds that back your stage, sector and cheque size, and introduces you only when they say yes.',
  primaryCta: { label: 'Apply for early access', href: '/get-matched' },
  secondaryCta: { label: 'How it works', href: '#journey' },
};

// Facts about how Raisedesk works (no usage numbers until they are real).
export const stats = [
  { icon: 'founders', value: 4, suffix: '', label: 'short steps to apply' },
  { icon: 'globe', value: 5, suffix: '', label: 'fit factors in every score' },
  { icon: 'handshake', value: 100, suffix: '%', label: 'opt-in introductions' },
] as const;

export const journey = {
  eyebrow: 'How it works',
  title: 'Four steps from application to introduction',
  steps: [
    { who: 'You', href: '/get-matched', title: 'Apply', text: 'Company, stage, sectors and round size. No deck needed to start.' },
    { who: 'Our team', href: '/platform#how-it-works', title: 'Review', text: 'A person reads every profile and checks it against investor theses.' },
    { who: 'Our team', href: '/tools/investor-fit', title: 'Shortlist', text: 'You get a ranked list, with the five reasons behind each match.' },
    { who: 'Investor', href: '/insights/warm-intros-vs-cold-outreach', title: 'Introduction', text: 'Investors read your summary first. We introduce you only if they opt in.' },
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
  text: 'Most founders lose months pitching investors who never invest at their stage or in their sector. We start you with the ones who do.',
};

export const aiMatching = {
  eyebrow: 'Try the fit score',
  title: 'Every match comes with its five reasons',
  text: 'Score an investor yourself. Pick Fits, Partly or No for each factor and watch the score change. This is the same scoring our team uses for your shortlist.',
  points: [
    'Matched on each investor’s stated thesis and past deals',
    'ESG and impact goals count towards the score',
    'Double opt-in introductions only',
  ],
  cta: { label: 'Open the full fit score tool', href: '/tools/investor-fit' },
};

// ---------------- Step 3: rest of the home page ----------------

export const audience = {
  eyebrow: 'Founders and investors',
  title: 'Built for both sides of the round',
  founders: {
    tag: 'For founders',
    title: 'Raising pre-seed to Series A?',
    text: 'One profile replaces a long list of cold emails. You get a shortlist, warm introductions, and our team’s help with the term sheet and closing.',
    points: ['A ranked investor shortlist with reasons', 'Introductions only after the investor opts in', 'Every profile reviewed by a person'],
    cta: { label: 'Start as a founder', href: '/founders' },
  },
  investors: {
    tag: 'For investors',
    title: 'Deal flow that matches your mandate',
    text: 'Startups screened against your stage, sectors and cheque size, each with a structured profile you can compare.',
    points: ['Only companies that fit your thesis', 'Comparable, structured company profiles', 'Diligence tracking in one place'],
    cta: { label: 'Join as an investor', href: '/investors' },
  },
};

// Services by the Businezexcellence team once an investor is interested.
export const dealSupport = {
  eyebrow: 'Businezexcellence makes founders’ life easy',
  title: 'We handle the deal work while you run the company',
  text: 'Raisedesk is run by the corporate law and company secretarial team at Businezexcellence StartX LLP. When an investor says yes, we stay with you through the calls, the paperwork and the closing filings.',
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
  title: 'Eight free tools. No sign-up.',
  text: 'Everything runs in your browser and nothing you type is sent to us. Workspace versions roll out to early-access members first.',
  items: [
    { icon: 'video', href: '/tools/pitch-deck-checklist', title: 'Virtual pitch room', text: 'Interactive slides, live Q&A and page-by-page engagement analytics after every session.', tone: 'dark' },
    { icon: 'lock', href: '/tools/data-room-checklist', title: 'Secure data room', text: 'Permissioned documents with watermarking, access logs and a real-time diligence checklist.', tone: 'light' },
    { icon: 'drop', href: '/tools/runway-calculator', title: 'Burn-rate analyzer', text: 'Runway, unit economics and the exact month you need the round to close.', tone: 'dark' },
    { icon: 'leaf', href: '/tools/esg-tracker', title: 'Impact & ESG tracker', text: 'Report the sustainability metrics investors increasingly ask for.', tone: 'dark' },
  ],
} as const;

// Success stories: add real, approved quotes here once you have them, then put
// <Stories /> back on the home page. Never publish invented quotes.
export const stories = {
  eyebrow: 'Success stories',
  title: 'Rounds closed with Raisedesk',
  items: [] as { quote: string; name: string; role: string; result: string }[],
};

export const faq = {
  eyebrow: 'Questions',
  title: 'Common questions',
  items: [
    { q: 'How does the AI decide which investors fit me?', a: 'It compares your profile (stage, sector, traction, round size, geography and impact goals) with each investor’s stated thesis and past deals, then shows the score and the reasons behind it.' },
    { q: 'How quickly will I see my first matches?', a: 'Raisedesk is in early access. Our team reviews every profile personally and emails you a ranked shortlist with the reasons behind each match. We will tell you when to expect it after you apply.' },
    { q: 'Can you help after an investor says yes?', a: 'Yes. The Businezexcellence StartX LLP team can support the whole transaction: investor discussions, reviewing the term sheet and shareholders’ agreement, taking coordination calls on your behalf, and the filings needed to close. This is a separate engagement with its own scope and fees.' },
    { q: 'What does it cost?', a: 'Matching and introductions are free during early access. Deal support (transaction work, SHA review, investor calls) is quoted separately before you engage us, and nobody is charged without agreeing to it first.' },
    { q: 'Are introductions really warm?', a: 'Yes. Investors opt in after seeing your summary, so every introduction starts with mutual interest rather than a cold email.' },
    { q: 'Who sees my information?', a: 'Only the Raisedesk team, to prepare your matches. Investors see your details only after you approve an introduction. You can ask us to correct or delete your data, or withdraw consent, at any time on the Your data rights page.' },
  ],
};

export const ctaBand = {
  title: 'Apply for early access',
  text: 'Four short steps. Our team reviews every profile personally and emails you your shortlist.',
  primary: { label: 'Start your application', href: '/get-matched' },
  secondary: { label: 'Talk to our team', href: '/contact' },
};

// ---------------- Effects ----------------
export const effects = {
  waterRipple: true, // water ripple under the cursor — always on
  waterRippleStyle: 'realistic' as 'realistic' | 'rings', // 'realistic' = WebGL water, 'rings' = simple circles
  designerCursor: true, // dot + gliding circle cursor (desktop only)
};
