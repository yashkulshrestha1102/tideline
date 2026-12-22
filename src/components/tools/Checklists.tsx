'use client';

import { Checklist, type CheckGroup } from './shared';

import { DPDPA_SITE as DPDPA, dpdp } from '@/lib/dpdpa';

const pitch: CheckGroup[] = [
  {
    title: 'The story',
    items: [
      { id: 'title', title: '1. Title: one line on what you do', text: 'Company name, logo and a single sentence a stranger understands. Avoid jargon like “AI-powered platform for synergies”.' },
      { id: 'problem', title: '2. Problem: who hurts, and how much', text: 'Name the customer and the cost of the problem today. A real customer quote beats a market statistic.' },
      { id: 'solution', title: '3. Solution: how you fix it', text: 'Show the product, not a feature list. One screenshot or a 3-step flow is enough.' },
      { id: 'why-now', title: '4. Why now', text: 'What changed (regulation, technology, behaviour) that makes this possible or urgent today.' },
    ],
  },
  {
    title: 'The evidence',
    items: [
      { id: 'traction', title: '5. Traction: your best proof of momentum', text: 'Lead with one metric that matters (revenue, retention, usage) and show the trend over time. Define it precisely.' },
      { id: 'market', title: '6. Market: bottom-up size', text: 'Customers × price, built up from your first segment. Top-down numbers from reports are easy to dismiss.' },
      { id: 'business-model', title: '7. Business model', text: 'How you make money, pricing, and unit economics if you have them (CAC, LTV, payback).' },
      { id: 'competition', title: '8. Competition and your edge', text: 'Be honest about alternatives, including spreadsheets and doing nothing. Say what you do that they cannot easily copy.' },
    ],
  },
  {
    title: 'The ask',
    items: [
      { id: 'gtm', title: '9. Go-to-market', text: 'The channels that work today and the ones you will test next, with early numbers.' },
      { id: 'team', title: '10. Team: why you', text: 'Relevant experience, what each founder owns, and key hires.' },
      { id: 'financials', title: '11. Financial plan', text: 'Revenue and burn for 18–24 months, and the milestones this round gets you to.' },
      { id: 'ask', title: '12. The ask', text: 'How much you are raising, the instrument, and the use of funds tied to milestones.' },
    ],
  },
];

const dataRoom: CheckGroup[] = [
  {
    title: 'Corporate',
    items: [
      { id: 'coi', title: 'Certificate of Incorporation, MOA and AOA', text: 'Latest versions, including all amendments.' },
      { id: 'registers', title: 'Statutory registers', text: 'Register of members, directors and KMP, charges, share transfers.' },
      { id: 'minutes', title: 'Board and shareholder minutes and resolutions', text: 'At least the last 3 years, signed.' },
      { id: 'roc', title: 'ROC filings', text: 'Annual returns (MGT-7), financial statements (AOC-4) and event-based forms, with challans.' },
    ],
  },
  {
    title: 'Cap table & past rounds',
    items: [
      { id: 'captable', title: 'Fully diluted cap table', text: 'Shares, CCPS, convertibles and ESOP pool, matching the register of members.' },
      { id: 'sha', title: 'Existing SHA / SSA and side letters', text: 'Every agreement with current investors.' },
      { id: 'allotments', title: 'Allotment filings (PAS-3) and valuation reports', text: 'Plus FEMA filings (FC-GPR) if any foreign investment came in.' },
      { id: 'esop', title: 'ESOP scheme and grant letters', text: 'Board and shareholder approvals and vesting schedules.' },
    ],
  },
  {
    title: 'Financial & tax',
    items: [
      { id: 'audited', title: 'Audited financial statements', text: 'Last 3 years (or since incorporation).' },
      { id: 'mis', title: 'Monthly MIS for the current year', text: 'P&L, cash flow and key metrics.' },
      { id: 'gst', title: 'GST registrations and returns', text: 'GSTR-1 and GSTR-3B filing status.' },
      { id: 'it', title: 'Income tax returns and TDS returns', text: 'With any notices and their status.' },
    ],
  },
  {
    title: 'Commercial & legal',
    items: [
      { id: 'customers', title: 'Key customer and vendor contracts', text: 'Top 10 by value, with renewal dates.' },
      { id: 'litigation', title: 'Litigation and notices', text: 'Any pending or threatened disputes, or a nil statement.' },
      { id: 'licences', title: 'Licences and registrations', text: 'Shops & establishment, sector licences, Startup India / DPIIT recognition.' },
    ],
  },
  {
    title: 'IP, people & data',
    items: [
      { id: 'ip', title: 'IP assignment from founders and employees', text: 'Plus trademark applications or registrations.' },
      { id: 'employment', title: 'Employment and consultant agreements', text: 'Including confidentiality and non-solicit clauses.' },
      { id: 'compliance', title: 'Labour law compliance', text: 'PF, ESI and professional tax registrations and filings.' },
      {
        id: 'dpdp',
        title: 'Data protection (DPDP Act) documents',
        text: (
          <>
            Privacy policy, consent notices, grievance officer details and a breach response plan. Check your readiness with the{' '}
            <a href={`${DPDPA}/scorecard`} target="_blank" rel="noopener">free DPDP scorecard</a> and draft documents with the{' '}
            <a href={`${DPDPA}/generator`} target="_blank" rel="noopener">DPDP document generator</a>.
          </>
        ),
      },
      {
        id: 'ropa',
        title: 'Record of processing activities (ROPA)',
        text: (
          <>
            A list of what personal data you collect, why, where it is stored and who you share it with. See{' '}
            <a href={dpdp.ropa} target="_blank" rel="noopener">how to build a ROPA under the DPDP Act</a>.
          </>
        ),
      },
      {
        id: 'dpa',
        title: 'Data processing agreements with vendors',
        text: (
          <>
            Signed agreements with cloud, CRM, payments and analytics vendors that handle user data. Read our guide to{' '}
            <a href={dpdp.dpa} target="_blank" rel="noopener">data processing agreements under the DPDP Act</a>.
          </>
        ),
      },
    ],
  },
];

const esg: CheckGroup[] = [
  {
    title: 'Environment',
    items: [
      { id: 'e-energy', title: 'We track electricity use for our office and servers' },
      { id: 'e-cloud', title: 'We know our cloud provider’s region and its renewable energy commitments' },
      { id: 'e-travel', title: 'We record business travel, especially flights' },
      { id: 'e-waste', title: 'We have an e-waste and device recycling practice' },
      { id: 'e-impact', title: 'If our product reduces emissions or waste, we measure it with a written method' },
    ],
  },
  {
    title: 'Social',
    items: [
      { id: 's-diversity', title: 'We track team composition, including gender at each level' },
      { id: 's-pay', title: 'We have a written, fair pay and promotion process' },
      { id: 's-benefits', title: 'Every full-time employee has health insurance' },
      { id: 's-posh', title: 'We have a POSH policy and an Internal Committee (if 10+ employees)' },
      { id: 's-customers', title: 'We track customer complaints and resolution time' },
    ],
  },
  {
    title: 'Governance',
    items: [
      { id: 'g-board', title: 'We hold regular board meetings with minutes' },
      { id: 'g-filings', title: 'Our ROC, tax and labour filings are up to date' },
      { id: 'g-conflicts', title: 'We have a policy for related-party transactions and conflicts of interest' },
      {
        id: 'g-dpdp',
        title: 'We comply with India’s DPDP Act for customer and employee data',
        text: (
          <>
            Learn what applies on the <a href={DPDPA} target="_blank" rel="noopener">DPDPA compliance hub</a>, including the rules for{' '}
            <a href={dpdp.employeeData} target="_blank" rel="noopener">employee data under the DPDP Act</a>.
          </>
        ),
      },
      { id: 'g-update', title: 'We send investors a regular update with metrics' },
    ],
  },
];

export const PitchDeckChecklist = () => <Checklist storageKey="rd-tool-pitch" groups={pitch} doneText="Deck complete — time to practise the story" />;
export const DataRoomChecklist = () => <Checklist storageKey="rd-tool-dataroom" groups={dataRoom} doneText="Diligence-ready" />;

export function EsgTracker() {
  return <Checklist storageKey="rd-tool-esg" groups={esg} doneText="Strong ESG foundation" />;
}
