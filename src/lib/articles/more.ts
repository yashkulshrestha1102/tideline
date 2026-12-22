import type { Article } from './types';
import { dpdp } from '@/lib/dpdpa';

export const dueDiligence: Article = {
  slug: 'prepare-for-due-diligence-data-room',
  cat: 'Fundraising',
  title: 'Preparing for due diligence: how to build a data room investors trust',
  description:
    'What due diligence covers in an Indian startup round, how to organise your data room, and the problems that most often delay closing.',
  mins: 9,
  published: '2026-12-21',
  tools: ['data-room-checklist', 'dilution-calculator'],
  body: [
    { type: 'p', text: 'Due diligence is the investor’s check that what you told them is true and that there are no hidden problems. It starts after a term sheet is signed and is the most common reason rounds take longer than planned. Founders who prepare a clean data room before they start fundraising often close weeks faster, and look far more credible while doing it.' },
    { type: 'h2', text: 'The three kinds of diligence' },
    { type: 'ul', items: [
      'Business diligence: market, customers, product, team and the metrics in your deck. Investors may call customers and former colleagues.',
      'Financial and tax diligence: accounts, MIS, revenue recognition, GST and income tax compliance, often done by a CA firm.',
      'Legal diligence: incorporation documents, cap table, past rounds, contracts, IP, employment and regulatory compliance, done by the investor’s lawyers.',
    ] },
    { type: 'h2', text: 'How to organise the data room' },
    { type: 'p', text: 'Use a shared folder with view-only access and clear numbered folders that mirror the investor’s request list: 1. Corporate, 2. Cap table and past rounds, 3. Financial and tax, 4. Commercial contracts, 5. IP, 6. People, 7. Regulatory and data protection. Name files consistently, include signed copies, and keep an index document that lists every file.' },
    { type: 'h2', text: 'The problems that delay closings most often' },
    { type: 'ol', items: [
      'Cap table mismatches: the spreadsheet does not match the register of members or the allotment filings.',
      'Missing or late ROC filings, or board resolutions that were never minuted.',
      'Past share allotments without the required valuation report or filings.',
      'FEMA reporting not done for earlier foreign investment.',
      'IP still owned by a founder or a freelancer because there is no assignment agreement.',
      'Employees or consultants without signed agreements, or ESOP grants promised by email but never approved.',
      'Customer contracts that need the customer’s consent for a change of control.',
      'No privacy policy, consent records or grievance officer under the DPDP Act.',
    ] },
    { type: 'p', text: 'Most of these can be fixed, but fixing them under a closing deadline is stressful and sometimes expensive. Some, like late filings, may need condonation or compounding, which takes time.' },
    { type: 'h2', text: 'A four-week preparation plan' },
    { type: 'ul', items: [
      'Week 1: collect corporate documents and reconcile the cap table against the statutory registers.',
      'Week 2: gather audited accounts, MIS, GST and income tax filings; list any notices.',
      'Week 3: collect customer, vendor and employment contracts; check IP assignments.',
      'Week 4: review data protection documents; write the index; fix gaps you found.',
    ] },
    { type: 'tip', title: 'Use the free checklist', text: 'Our data room checklist lists every document Indian investors typically request, folder by folder, and saves your progress as you go.' },
    { type: 'links', title: 'Data protection documents for your data room', items: [
      { label: 'Record of processing activities (ROPA) under the DPDP Act', href: dpdp.ropa, note: 'What it is and how to build one' },
      { label: 'Data processing agreements under the DPDP Act', href: dpdp.dpa, note: 'For every vendor that handles user data' },
      { label: 'Grievance officer and DPO in India', href: dpdp.grievanceOfficer, note: 'Who to appoint and where to publish it' },
      { label: 'Data breach response under the DPDP Rules', href: dpdp.breach, note: 'Investors ask whether you have a plan' },
      { label: 'DPDP readiness scorecard', href: dpdp.scorecard, note: 'Find gaps before the investor’s lawyers do' },
    ] },
    { type: 'p', text: 'This article is general information, not legal advice.' },
  ],
};

export const investorUpdates: Article = {
  slug: 'writing-investor-updates',
  cat: 'Investors',
  title: 'Writing investor updates that build trust (with a template)',
  description:
    'Why monthly investor updates matter even before you raise, what to include, and a simple structure you can reuse every month.',
  mins: 6,
  published: '2026-12-21',
  tools: ['investor-update-generator', 'runway-calculator'],
  body: [
    { type: 'p', text: 'The best fundraising tool most founders ignore is a short, regular update email. Investors who have watched you hit your numbers month after month decide faster when you raise. Existing investors who know what you need make introductions without being asked. And writing the update forces you to look at your own numbers honestly.' },
    { type: 'h2', text: 'Who should get it' },
    { type: 'ul', items: [
      'Your current investors, always.',
      'Prospective investors who said “too early” or “keep us posted”. This is how “not now” becomes “yes”.',
      'Advisors and mentors who can help with the asks.',
    ] },
    { type: 'h2', text: 'What to include' },
    { type: 'ol', items: [
      'A one-line summary (TL;DR) of the month.',
      'Three to six key metrics, the same ones every month, with the change from last month.',
      'Highlights: wins, launches, key hires.',
      'Challenges: what went wrong and what you are doing about it.',
      'Cash: net burn and runway.',
      'Asks: specific introductions or help you need.',
    ] },
    { type: 'h2', text: 'Habits that make updates work' },
    { type: 'ul', items: [
      'Send on the same day every month, even when the month was bad. Silence worries investors more than bad news.',
      'Keep it short enough to read on a phone in two minutes.',
      'Keep the metrics consistent so trends are visible; do not swap metrics when one looks bad.',
      'Make asks specific: “intro to the CFO of a mid-size NBFC” beats “any customer intros”.',
      'Thank people who helped last month by name.',
    ] },
    { type: 'tip', title: 'Generate yours in two minutes', text: 'Our free investor update generator turns your metrics, highlights and asks into a ready-to-send email you can copy.' },
  ],
};

export const pitchDeck: Article = {
  slug: 'pitch-deck-what-each-slide-must-prove',
  cat: 'Fundraising',
  title: 'The 12-slide pitch deck: what each slide must prove',
  description:
    'A slide-by-slide guide to a seed pitch deck, built around the one question each slide has to answer for an investor.',
  mins: 8,
  published: '2026-12-21',
  tools: ['pitch-deck-checklist', 'unit-economics'],
  body: [
    { type: 'p', text: 'Investors often spend only a few minutes on a deck before deciding whether to take a meeting. A good deck is not a complete description of your company; it is a sequence of answers to the questions an investor is silently asking. Build each slide around the one thing it must prove.' },
    { type: 'h2', text: 'The story (slides 1–4)' },
    { type: 'ul', items: [
      'Title — “What do you do?” One plain sentence a stranger would understand.',
      'Problem — “Is this pain real?” Name the customer and the cost of the problem today; a real quote helps.',
      'Solution — “Does this fix it?” Show the product working, not a feature list.',
      'Why now — “Why hasn’t this been done?” The change in technology, regulation or behaviour that opens the door.',
    ] },
    { type: 'h2', text: 'The evidence (slides 5–8)' },
    { type: 'ul', items: [
      'Traction — “Is it working?” Your strongest metric, as a trend, precisely defined.',
      'Market — “Can it get big?” A bottom-up estimate from your first segment outward.',
      'Business model — “Will it make money?” Pricing, and unit economics if you have them.',
      'Competition — “Why will you win?” Honest alternatives, including doing nothing, and your edge.',
    ] },
    { type: 'h2', text: 'The plan and the ask (slides 9–12)' },
    { type: 'ul', items: [
      'Go-to-market — “How will customers find you?” Channels that work today, with numbers.',
      'Team — “Why you?” Experience that matters for this problem, and who owns what.',
      'Financial plan — “What happens with the money?” 18–24 months of revenue and burn, with milestones.',
      'The ask — “What are you raising?” Amount, instrument and use of funds tied to those milestones.',
    ] },
    { type: 'h2', text: 'Common mistakes' },
    { type: 'ul', items: [
      'Too much text: if it cannot be read in ten seconds, it will not be read.',
      'Top-down market sizes (“1% of a huge market”) with no path to the first customers.',
      'Vanity metrics such as downloads or sign-ups without engagement or revenue.',
      'Hiding the competition, which suggests you have not looked.',
      'An ask with no milestones, so the investor cannot see what success looks like.',
    ] },
    { type: 'tip', title: 'Check your deck', text: 'Use the free pitch deck checklist to tick off each slide, with what it must prove and the most common mistake to avoid.' },
  ],
};
