// ------------------------------------------------------------
// Copy for the inner pages. Edit text here.
// Keep headings plain: no accent words, no "X, not Y" lines.
// ------------------------------------------------------------
import type { FeatureRow } from '@/components/page/FeatureRows';
import type { GridItem } from '@/components/page/FeatureGrid';
import type { TimelineStep } from '@/components/page/Timeline';
import type { NumberItem } from '@/components/page/NumberBand';

/* ===================== PLATFORM ===================== */
export const platformPage = {
  hero: {
    crumb: 'The Platform',
    eyebrow: 'The Platform',
    title: 'How a round runs on Raisedesk',
    text: 'From your first profile to the closing filings: who does what at each step, and what you get. Now in early access.',
    primary: { label: 'Get matched', href: '/get-matched' },
    secondary: { label: 'Talk to our team', href: '/contact' },
  },
  timeline: {
    eyebrow: 'How it works',
    title: 'Six steps from profile to closing',
    text: 'How a round moves through Raisedesk. During early access our team runs matching and introductions with you, step by step.',
    steps: [
      { icon: 'bulb', href: '/get-matched', tag: 'Step 1', title: 'Build your profile', text: 'A short guided form captures your company, stage, sectors and round. No deck needed to start.' },
      { icon: 'search', href: '/tools/investor-fit', tag: 'Step 2', title: 'Get your shortlist', text: 'Our AI scores every investor on stage, sector, ticket size, geography and ESG fit.' },
      { icon: 'handshake', href: '/insights/warm-intros-vs-cold-outreach', tag: 'Step 3', title: 'Warm introductions', text: 'Investors opt in after reading your summary, so every intro starts with mutual interest.' },
      { icon: 'video', href: '/tools/pitch-deck-checklist', tag: 'Step 4', title: 'Pitch with insight', text: 'Run live sessions in the pitch room and see which slides held attention.' },
      { icon: 'lock', href: '/tools/data-room-checklist', tag: 'Step 5', title: 'Diligence, organised', text: 'Share a permissioned data room and track every request in one checklist.' },
      { icon: 'rocket', href: '/deal-support', tag: 'Step 6', title: 'Close & grow', text: 'Sign, close and keep investors updated with built-in reporting.' },
    ] satisfies TimelineStep[],
  },
  rows: [
    {
      id: 'ai-matching',
      link: { label: 'Try the investor fit score', href: '/tools/investor-fit' },
      eyebrow: 'AI matching',
      title: 'Five reasons behind every score',
      text: 'Every match comes with a transparent breakdown, so you know why an investor fits and what to sharpen before you pitch.',
      bullets: ['Matched on each investor’s thesis and past deals', 'Stage 30%, sector 25%, cheque 20%, geography 15%, ESG 10%', 'Scores refresh as your metrics grow'],
      visual: 'score',
    },
    {
      id: 'security',
      link: { label: 'How we protect your data', href: '/privacy' },
      eyebrow: 'Security',
      title: 'Your data stays with us until you approve an introduction',
      text: 'Your data is protected at every step and handled under India’s DPDP Act, with you in control of who sees what and when.',
      bullets: ['Encryption in transit (HTTPS) and at rest', 'Nothing shared with an investor without your approval', 'Consent you can withdraw at any time'],
      visual: 'shield',
    },
  ] satisfies FeatureRow[],
  faq: [
    { q: 'Who can join Raisedesk?', a: 'Founders raising from pre-seed to Series A, and investors (angels, funds, family offices and corporate VCs) who want curated, thesis-matched deal flow. You must be 18 or older.' },
    { q: 'What is early access?', a: 'Raisedesk is opening in stages. Early members get matching and warm introductions run by our team first; workspace tools such as the pitch room and data room roll out to them next.' },
    { q: 'How is my data used for matching?', a: 'Only to compute fit scores and show you relevant investors. You control what investors can see before and after an introduction.' },
    { q: 'Can I use Raisedesk alongside my own network?', a: 'Yes. You can add investors you already know and track every conversation in one pipeline.' },
  ],
};

/* ===================== FOUNDERS ===================== */
export const foundersPage = {
  hero: {
    crumb: 'For Founders',
    eyebrow: 'For Founders',
    title: 'Raising pre-seed to Series A in India? Start here.',
    text: 'One profile, a ranked list of investors who fit, free tools to prepare, and a legal team to help you close.',
    primary: { label: 'Apply free', href: '/get-matched' },
    secondary: { label: 'How it works', href: '/platform#how-it-works' },
  },
  rows: [
    {
      id: 'founder-profile',
      link: { label: 'Build your profile', href: '/get-matched' },
      eyebrow: 'Your profile',
      title: 'Tell your story once',
      text: 'A guided profile turns your vision and metrics into an investor-ready summary that powers every match.',
      bullets: ['Guided questions, no deck required', 'Profile strength score with tips', 'Auto-generated one-page summary'],
      visual: 'profile',
    },
    {
      id: 'pitch-room',
      link: { label: 'Use the pitch deck checklist', href: '/tools/pitch-deck-checklist' },
      status: 'Rolling out',
      eyebrow: 'Pitch room',
      title: 'See which slides held attention',
      text: 'Present live or share asynchronously, answer questions in context and see engagement slide by slide.',
      bullets: ['Live sessions with Q&A', 'Slide-level attention analytics', 'Shareable, trackable deck links'],
      visual: 'pitch',
    },
    {
      id: 'data-room',
      link: { label: 'Use the data room checklist', href: '/tools/data-room-checklist' },
      status: 'Rolling out',
      eyebrow: 'Data room',
      title: 'A data room investors can find their way around',
      text: 'A permissioned data room with a live checklist, so investors find what they need and you see what they viewed.',
      bullets: ['Folder-level permissions', 'View tracking per investor', 'Request checklist with status'],
      visual: 'data',
    },
  ] satisfies FeatureRow[],
  toolkit: {
    eyebrow: 'Founder toolkit',
    title: 'Free tools for the numbers investors ask about',
    text: 'Free tools you can use right now. All eight are on the tools page.',
    items: [
      { icon: 'drop', href: '/tools/runway-calculator', title: 'Burn-rate analyzer', text: 'Runway, burn and the month your round must close.' },
      { icon: 'chart', href: '/tools/unit-economics', title: 'Unit economics', text: 'CAC, LTV and payback in one clean view.' },
      { icon: 'leaf', href: '/tools/esg-tracker', title: 'ESG tracker', text: 'Report the impact metrics investors ask for.' },
      { icon: 'doc', href: '/tools/investor-update-generator', title: 'Investor updates', text: 'Send polished monthly updates in minutes.' },
      { icon: 'layers', href: '/tools/dilution-calculator', title: 'Dilution & cap table', text: 'Model your round and see what you own after it.' },
      { icon: 'target', href: '/tools/investor-fit', title: 'Investor fit score', text: 'Score any investor on the five factors we use.' },
    ] satisfies GridItem[],
  },
  faq: [
    { q: 'Can someone handle investor calls and the SHA for me?', a: 'Yes. Our deal support team at Businezexcellence StartX LLP can join or take investor calls on your behalf, review the term sheet and shareholders’ agreement clause by clause, and run the transaction through to closing and filings. It is a separate engagement, quoted before you start.' },
    { q: 'Do I need a pitch deck to start?', a: 'No. The guided profile is enough to generate your first matches. You can add a deck any time.' },
    { q: 'Which stages do you support?', a: 'Pre-seed, seed and Series A rounds across most sectors.' },
    { q: 'Can investors see my profile without permission?', a: 'Investors see a short summary only. Full details and documents are shared after you accept an introduction.' },
  ],
};

/* ===================== INVESTORS ===================== */
export const investorsPage = {
  hero: {
    crumb: 'For Investors',
    eyebrow: 'For Investors',
    title: 'Startups matched to your cheque size, sector and stage',
    text: 'Every startup completes a structured profile and is scored against your mandate before it reaches you.',
    primary: { label: 'Join as an investor', href: '/get-matched' },
    secondary: { label: 'Talk to our team', href: '/contact' },
  },
  rows: [
    {
      id: 'deal-flow',
      link: { label: 'Share your thesis', href: '/get-matched' },
      eyebrow: 'Curated deal flow',
      title: 'A ranked shortlist of startups',
      text: 'Startups ranked by fit, so your team spends its time on conversations.',
      bullets: ['Ranked by thesis fit', 'Structured, comparable profiles', 'Save, share and assign to partners'],
      visual: 'deals',
    },
    {
      id: 'thesis',
      link: { label: 'Try the fit score', href: '/tools/investor-fit' },
      eyebrow: 'Thesis matching',
      title: 'Tell us your thesis once',
      text: 'Set stage, sectors, ticket size and geography once. Matching sharpens as you tell us which companies you pass on and why.',
      bullets: ['Multi-fund and multi-partner theses', 'Impact and ESG preferences', 'Improves with your feedback'],
      visual: 'thesis',
    },
    {
      id: 'diligence',
      link: { label: 'Use the diligence checklist', href: '/tools/data-room-checklist' },
      status: 'Rolling out',
      eyebrow: 'Due diligence',
      title: 'Diligence requests in one list',
      text: 'Request documents, track responses and collaborate with your team inside each company’s data room.',
      bullets: ['Request lists with status', 'Team notes and ratings', 'Exportable diligence reports'],
      visual: 'data',
    },
  ] satisfies FeatureRow[],
  benefits: {
    eyebrow: 'Why investors use Raisedesk',
    title: 'Why investors use Raisedesk',
    items: [
      { icon: 'filter', href: '/get-matched', title: 'Pre-screened', text: 'Every company completes a structured profile before it reaches you.' },
      { icon: 'target', href: '/tools/investor-fit', title: 'Thesis-first', text: 'Matches follow your mandate: stage, sector, cheque size and geography.' },
      { icon: 'users', href: '/contact', title: 'Team workflows', text: 'Assign deals, leave notes and keep partners aligned.' },
      { icon: 'eye', href: '/tools/data-room-checklist', title: 'Full visibility', text: 'Metrics, documents and history in one view.' },
      { icon: 'shield', href: '/privacy', title: 'Confidential', text: 'Granular access and audit trails on every room.' },
      { icon: 'globe', href: '/get-matched', title: 'Free in early access', text: 'Share your thesis and start receiving matched companies at no cost.' },
    ] satisfies GridItem[],
  },
};

/* ===================== INSIGHTS ===================== */
export const insightsPage = {
  hero: {
    crumb: 'Insights',
    eyebrow: 'Insights',
    title: 'Guides for founders raising in India',
    text: 'Practical guides on rounds, term sheets, SHAs and diligence, written by our corporate law team.',
  },
};

/* ===================== ABOUT ===================== */
export const aboutPage = {
  hero: {
    crumb: 'About',
    eyebrow: 'About Raisedesk',
    title: 'Built by a company secretarial practice in Noida',
    text: 'Raisedesk is a product of Businezexcellence StartX LLP. We built it after years of seeing good companies stall because they were talking to the wrong investors.',
  },
  mission:
    'Fundraising in India still runs on who you know. Raisedesk matches founders and investors on fit instead: stage, sector, cheque size, geography and impact, with a person from our team checking every match.',
  values: {
    eyebrow: 'What we believe',
    title: 'What we promise',
    items: [
      { icon: 'eye', href: '/tools/investor-fit', title: 'Every score is explained', text: 'You see the five factors and their weights. Try them in the fit score tool.' },
      { icon: 'handshake', href: '/insights/warm-intros-vs-cold-outreach', title: 'Both sides opt in', text: 'We introduce you only after the investor has read your summary and said yes.' },
      { icon: 'shield', href: '/your-rights', title: 'Your data, your call', text: 'Correct, export or delete your data any time from the Your data rights page.' },
      { icon: 'leaf', href: '/tools/esg-tracker', title: 'Impact counts', text: 'ESG fit is one of the five factors in every match score.' },
    ] satisfies GridItem[],
  },
  numbers: [
    { value: 2021, label: 'Businezexcellence StartX LLP founded' },
    { value: 5, label: 'Fit factors behind every match score' },
    { value: 22, label: 'Indian languages for our privacy notice' },
  ] satisfies NumberItem[],
  team: [
    {
      name: 'Shilpi Kulshrestha',
      role: 'Founder Partner, Businezexcellence StartX LLP',
      image: '/images/team/shilpi-kulshrestha.webp',
      credentials: 'Company Secretary (ICSI) · LLB, University of Delhi · M.Com',
      bio: 'Corporate lawyer and Company Secretary with over a decade of experience in company law, data protection and regulatory compliance. Before founding Businezexcellence StartX LLP in 2021 she was Senior Manager – Legal and Company Secretary at VWO, and Legal Counsel and Company Secretary (India) at Thales Digital Identity and Security. She mentors early-stage founders with the Stanford Seed Spark programme and the WEneurs Forum.',
      linkedin: 'https://www.linkedin.com/in/shilpikulshrestha/',
    },
  ],
};

/* ===================== CONTACT ===================== */
export const contactPage = {
  hero: {
    crumb: 'Contact',
    eyebrow: 'Contact',
    title: 'Talk to the team',
    text: 'Questions about the platform, early access, partnerships or press? We read every message and reply by email.',
  },
  channels: [
    { icon: 'mail', label: 'Email', value: 'shilpi.kulshrestha@businezexcellence.com', href: 'mailto:shilpi.kulshrestha@businezexcellence.com' },
    { icon: 'phone', label: 'Phone', value: '+91 88001 38008', href: 'tel:+918800138008' },
    { icon: 'pin', label: 'Office', value: 'Businezexcellence StartX LLP, Anthurium Office Space, Sector 73, Noida, Uttar Pradesh 201307', href: 'https://www.google.com/maps/search/?api=1&query=Anthurium+Office+Space+Sector+73+Noida' },
  ],
  topics: ['I’m a founder', 'I’m an investor', 'Deal support', 'Partnerships', 'Press', 'Something else'],
};
