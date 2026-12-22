import type { Article } from './types';
import { dpdp } from '@/lib/dpdpa';

export const firstMeeting: Article = {
  slug: 'what-investors-look-for-first-meeting',
  cat: 'Investors',
  title: 'What investors look for in a first meeting',
  description:
    'The questions running through an investor’s mind in a first pitch, and how to answer them in the first fifteen minutes.',
  mins: 5,
  published: '2026-12-21',
  body: [
    { type: 'p', text: 'A first meeting is rarely where an investment decision is made. It is where an investor decides whether to spend more time on you. Most of that judgement forms in the opening minutes, around a handful of questions they are asking themselves whether or not they say them out loud.' },
    { type: 'h2', text: '1. Is the problem real and painful?' },
    { type: 'p', text: 'Investors want to hear who has the problem, how they cope with it today and what it costs them. A specific customer story is more convincing than a large market number. If you can say “we spoke to forty finance heads and thirty-one were doing this by hand in spreadsheets,” you have their attention.' },
    { type: 'h2', text: '2. Why this team?' },
    { type: 'p', text: 'Early-stage investors back people. Explain what you know about this problem that others do not, and what you have already done that shows you can execute. Relevant experience, early hires you persuaded to join and the speed at which you ship all count.' },
    { type: 'h2', text: '3. What is the evidence so far?' },
    { type: 'p', text: 'At pre-seed that might be customer interviews, letters of intent or a waiting list. At seed it is usually revenue, usage or retention. Lead with the one number that best shows momentum, and be ready to explain exactly how it is measured.' },
    { type: 'h2', text: '4. How big can this get?' },
    { type: 'p', text: 'Venture investors need a few companies to grow very large. Show how you get from your first customers to a much larger market, step by step, rather than quoting a top-down market size from a report.' },
    { type: 'h2', text: '5. Is this a fit for our fund?' },
    { type: 'p', text: 'Even a great company is a pass if it does not match the fund’s stage, sector, cheque size or geography. Researching the investor before the meeting, and saying why you think you fit their thesis, saves both sides time.' },
    { type: 'h2', text: 'Practical tips for the meeting' },
    { type: 'ul', items: [
      'Open with a one-sentence description of what you do, then the problem.',
      'Leave at least half the time for questions; the conversation tells you more than the deck.',
      'Answer the question asked. If you do not know, say so and follow up.',
      'Agree a clear next step before you leave: a second meeting, a data request or a decision date.',
      'Send a short thank-you email the same day with anything you promised.',
    ] },
    { type: 'tip', title: 'How Raisedesk helps', text: 'Raisedesk shows why each investor fits your company on stage, sector, cheque size, geography and impact focus, so you walk into the first meeting knowing what they care about.' },
  ],
};

export const impactMetrics: Article = {
  slug: 'impact-metrics-early-stage-startups',
  cat: 'ESG',
  title: 'Impact metrics early-stage startups can track from day one',
  description:
    'A lightweight set of environmental, social and governance metrics an early-stage startup can track without a sustainability team.',
  mins: 7,
  published: '2026-12-21',
  body: [
    { type: 'p', text: 'More investors now ask early-stage companies about environmental, social and governance (ESG) topics, and impact-focused funds make them central to their decision. For a small startup this can feel like a large-company exercise. It does not need to be. A short list of honest, simple metrics, tracked from the start, is far more credible than a polished report written the week before a raise.' },
    { type: 'h2', text: 'Start with your core impact' },
    { type: 'p', text: 'If your product itself creates a positive outcome, measure that first. Choose one or two metrics that follow directly from how customers use the product, and define them precisely so they cannot be inflated.' },
    { type: 'ul', items: [
      'A climate company might track emissions avoided per customer, with a documented method.',
      'An edtech company might track learners who complete a course and pass an assessment.',
      'A fintech company might track first-time borrowers who get access to formal credit.',
    ] },
    { type: 'h2', text: 'Environmental basics' },
    { type: 'ul', items: [
      'Electricity use and its source for your office and servers.',
      'Business travel by mode, especially flights.',
      'Your main cloud provider and the region your workloads run in.',
    ] },
    { type: 'p', text: 'You do not need a full carbon audit at seed stage. Keeping these records from the beginning makes one much easier later.' },
    { type: 'h2', text: 'Social metrics' },
    { type: 'ul', items: [
      'Team size and composition, including gender diversity at each level.',
      'Employee turnover and the reasons people leave.',
      'Health insurance and other benefits offered to all employees.',
      'Customer complaints and how quickly they are resolved.',
    ] },
    { type: 'h2', text: 'Governance from day one' },
    { type: 'ul', items: [
      'Board or advisory meetings held and minuted.',
      'Statutory filings and compliance up to date.',
      'A written policy on data protection, including how you meet India’s DPDP Act for customer data.',
      'Clear processes for related-party transactions and conflicts of interest.',
    ] },
    { type: 'links', title: 'Data protection is part of the G in ESG', items: [
      { label: 'DPDP compliance for startups and SMEs', href: dpdp.startups, note: 'The governance basics for user data' },
      { label: 'Employee data under the DPDP Act', href: dpdp.employeeData, note: 'The S and the G together' },
      { label: 'AI and data protection', href: dpdp.aiData, note: 'If your product uses personal data to train models' },
    ] },
    { type: 'tip', title: 'Keep it honest', text: 'Report the method behind every number and avoid claims you cannot support. Overstated environmental or social claims can damage trust with investors and customers, and may breach advertising rules.' },
    { type: 'h2', text: 'Make it a habit' },
    { type: 'p', text: 'Put these metrics in the same monthly update you send investors. A small table that changes over time shows discipline, and it means that when an impact investor asks, you already have the answer.' },
    { type: 'tip', title: 'How Raisedesk helps', text: 'Raisedesk weighs impact and ESG preferences in every match, and an ESG tracker for founders is rolling out to early-access members.' },
  ],
};
