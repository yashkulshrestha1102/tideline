import type { Article } from './types';

export const runway: Article = {
  slug: 'runway-math-when-to-raise',
  cat: 'Finance',
  title: 'Runway math: when to start raising your next round',
  description:
    'How to calculate your real runway, why you should start fundraising long before cash runs low, and the simple plan that keeps you out of a forced raise.',
  mins: 6,
  published: '2026-12-21',
  body: [
    { type: 'p', text: 'Runway is the number of months your company can operate before it runs out of cash. It sounds simple, and most founders know their number roughly. The trouble is that a raise takes far longer than it seems from the outside, and founders who start too late end up negotiating from weakness.' },
    { type: 'h2', text: 'Calculate runway properly' },
    { type: 'p', text: 'The basic formula is cash in the bank divided by monthly net burn. Net burn is what you spend in a month minus the cash that comes in from customers in that month. Three adjustments make the number honest:' },
    { type: 'ul', items: [
      'Use an average of the last three months of burn, not your best month.',
      'Add the hires and costs you have already committed to, even if they start later.',
      'Do not count revenue you hope to win; count only revenue that is contracted or reliably recurring.',
    ] },
    { type: 'tip', title: 'Example', text: 'You have ₹1.2 crore in the bank. Average monthly spend is ₹14 lakh and customers pay ₹4 lakh a month, so net burn is ₹10 lakh. Runway is 12 months. If two committed hires add ₹2 lakh a month from next quarter, your real runway is closer to 10–11 months.' },
    { type: 'h2', text: 'Work backwards from the date you need the money' },
    { type: 'p', text: 'A round has several stages: preparing materials and your investor list, first meetings, follow-ups and diligence, then legal documents and the money actually arriving. Each stage can take weeks, and they rarely go faster than planned. Many founders find that a full round takes four to six months from first preparation to cash in the bank, and it can take longer in a slow market.' },
    { type: 'p', text: 'You also want a buffer, so that if the first attempt does not close you still have time to adjust and try again. Put those together and a common rule of thumb is to start preparing when you have at least nine to twelve months of runway left.' },
    { type: 'h2', text: 'Raise from strength' },
    { type: 'p', text: 'Investors can tell when a company has three months of cash left. It weakens your negotiating position on valuation and terms, and it pushes you to accept the first offer rather than the right partner. Starting early means you can walk away from a bad fit.' },
    { type: 'h2', text: 'If you are already short of runway' },
    { type: 'ul', items: [
      'Cut or delay costs that do not affect growth or the metrics investors will ask about.',
      'Talk to existing investors early; they may bridge you to the next round.',
      'Look at revenue you can bring forward, such as annual prepayments from customers.',
      'Be honest with your team about the plan and the timeline.',
    ] },
    { type: 'tip', title: 'How Raisedesk helps', text: 'A burn-rate analyzer that shows runway and the month your round needs to close is one of the founder tools rolling out to Raisedesk early-access members.' },
    { type: 'p', text: 'This article is general information, not financial advice. Your numbers and circumstances are unique, so check your plan with your finance adviser.' },
  ],
};

export const dilution: Article = {
  slug: 'founders-guide-dilution-cap-table',
  cat: 'Finance',
  title: 'A founder’s guide to dilution and the cap table',
  description:
    'What dilution really means, how to read a simple cap table, and the questions to ask before you sign a term sheet.',
  mins: 9,
  published: '2026-12-21',
  body: [
    { type: 'p', text: 'Every time a company raises money by issuing new shares, the existing shareholders own a smaller percentage. That is dilution. It is not a bad thing in itself: owning a smaller share of a much more valuable company is usually the point of raising. But founders who do not understand the arithmetic can give away more than they intended, round after round.' },
    { type: 'h2', text: 'Pre-money, post-money and ownership' },
    { type: 'p', text: 'The pre-money valuation is what the company is worth before the new investment. The post-money valuation is the pre-money valuation plus the new money. The new investor’s ownership is their investment divided by the post-money valuation.' },
    { type: 'tip', title: 'Example', text: 'Pre-money valuation ₹20 crore, new investment ₹5 crore, so post-money is ₹25 crore. The investor owns 5 ÷ 25 = 20%. If the two founders owned 50% each before, they now own 40% each.' },
    { type: 'h2', text: 'What a cap table shows' },
    { type: 'p', text: 'A capitalisation table lists every shareholder, how many shares or convertible instruments they hold, and their percentage ownership. A simple one has columns for each round so you can see how ownership changes over time. Keep yours in a spreadsheet you understand, and make sure it matches your company’s statutory registers.' },
    { type: 'h2', text: 'The option pool shuffle' },
    { type: 'p', text: 'Investors often ask for an employee stock option pool (ESOP) to be created or enlarged as part of the round, and for it to be counted in the pre-money valuation. That means the dilution from the pool falls on the existing shareholders, not on the new investor. It is common, but it effectively lowers the valuation you are getting, so model it before you agree.' },
    { type: 'h2', text: 'Convertible instruments' },
    { type: 'p', text: 'Early rounds in India often use instruments that convert into equity later, such as compulsorily convertible preference shares (CCPS) or convertible notes, or SAFE-style agreements for overseas investors. Their conversion depends on terms such as a valuation cap or a discount. Add them to your cap table as if they had converted, so you see your real ownership after the next round.' },
    { type: 'h2', text: 'Questions to ask before you sign' },
    { type: 'ul', items: [
      'What is the fully diluted ownership of each founder after this round, including the option pool and all convertibles?',
      'Is the option pool counted before or after the new money?',
      'Do any instruments have liquidation preferences, and are they participating or non-participating?',
      'Are there anti-dilution protections, and which kind?',
      'How much ownership would the founders keep if we raise two more rounds on similar terms?',
    ] },
    { type: 'h2', text: 'Keep it clean' },
    { type: 'p', text: 'Investors look closely at the cap table during diligence. Too many small shareholders, undocumented promises of equity or unclear vesting can slow a round down. Document every grant in writing, keep founder vesting sensible, and make sure your filings with the Registrar of Companies are up to date.' },
    { type: 'p', text: 'This article is general information, not legal, tax or investment advice. Share issues in India involve company law, FEMA (for foreign investors) and tax rules, so take professional advice on your specific round.' },
  ],
};
