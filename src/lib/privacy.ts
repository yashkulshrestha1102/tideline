/**
 * Single source of truth for Raisedesk's DPDP Act, 2023 / DPDP Rules, 2025 details.
 * Every privacy page, consent checkbox and request form reads from here,
 * so a change (new grievance officer, new purpose, new processor) is made once.
 */

export const NOTICE_VERSION = '1.0';
export const NOTICE_EFFECTIVE = '21 December 2026';

export const fiduciary = {
  name: 'Businezexcellence StartX LLP',
  address: 'Anthurium Office Space, Sector 73, Noida, Uttar Pradesh 201307, India',
  product: 'Raisedesk',
  website: 'https://raisedesk.businezexcellence.com',
} as const;

export const grievanceOfficer = {
  name: 'Shilpi Kulshrestha',
  role: 'Grievance Officer',
  email: 'shilpi.kulshrestha@businezexcellence.com',
  phone: '+91 88001 38008',
  phoneHref: '+918800138008',
  hours: 'Monday to Friday, 10:00 AM – 6:00 PM IST',
  acknowledge: 'within 48 hours',
  resolve: 'as early as possible, and in any case within 90 days',
} as const;

export const board = {
  name: 'Data Protection Board of India',
  url: 'https://dpbi.gov.in',
} as const;

/** Rule 3(a)–(b): an itemised description of personal data, each with its specific purpose. */
export type Purpose = {
  id: 'matching' | 'enquiry' | 'insights' | 'account' | 'dealsupport' | 'security';
  title: string;
  where: string;
  data: string[];
  purpose: string;
  basis: string;
  retention: string;
  /** First-person text shown next to the consent checkbox. */
  consent: string;
  optional?: boolean;
};

export const purposes: Purpose[] = [
  {
    id: 'matching',
    title: 'Founder and investor matching',
    where: 'Get matched form',
    data: [
      'Full name and work email',
      'Whether you are a founder or an investor',
      'Company or fund name and website',
      'Stage, sectors, round or ticket size and regions',
    ],
    purpose:
      'To create your matching profile, compare it with investor theses or startup profiles, email you your matches, and make introductions only when you approve them.',
    consent:
      'use my name, email, role, company and round details to build my matching profile, compare it with investor or startup profiles, email me my matches, and share my profile only with the people I approve.',
    basis: 'Your consent (Section 6)',
    retention:
      'Until you withdraw consent or ask us to delete it. If you are inactive for 3 years we delete it, after emailing you 48 hours in advance.',
  },
  {
    id: 'enquiry',
    title: 'Replying to your message',
    where: 'Contact form',
    data: ['Full name and work email', 'Company (optional)', 'Topic and message'],
    purpose: 'To read and answer your question, partnership or press request.',
    basis: 'Your consent (Section 6)',
    consent: 'use my name, email, company and message to reply to my enquiry.',
    retention: '12 months after your enquiry is closed, unless you ask us to delete it sooner.',
  },
  {
    id: 'insights',
    title: 'Monthly funding insights (optional)',
    where: 'Newsletter box and Get matched form',
    data: ['Email address'],
    purpose: 'To send our monthly email of funding insights. Every email has an unsubscribe link.',
    basis: 'Your separate, optional consent (Section 6)',
    consent: 'email me the monthly funding insights newsletter.',
    retention: 'Until you unsubscribe or withdraw consent.',
    optional: true,
  },
  {
    id: 'account',
    title: 'Your Raisedesk account',
    where: 'Sign in (opening to early-access members)',
    data: ['Email address', 'Password (stored only as a secure hash)', 'Sign-in time'],
    purpose: 'To let you sign in securely and keep your matches, intros and data room in one place.',
    basis: 'Your consent, given when you create your account (Section 6)',
    consent: 'use my email and password to create and secure my Raisedesk account.',
    retention: 'While your account is active. Deleted when you close it or after 3 years of inactivity, with 48 hours’ notice.',
  },
  {
    id: 'dealsupport',
    title: 'Deal support (only if you engage us)',
    where: 'Separate engagement with Businezexcellence StartX LLP',
    data: [
      'Your name, contact details and role',
      'Company documents you share: term sheet, shareholders’ agreement, cap table, financials',
      'Notes of investor calls we join or take on your behalf',
    ],
    purpose:
      'To provide the transaction support, investor discussions, agreement review and calls you engage us for, and to complete the related company law filings.',
    basis: 'Your consent, given in the engagement letter (Section 6), and our legal duties for statutory filings',
    retention: 'For the engagement and then as long as company law and professional record-keeping rules require, after which it is deleted.',
    consent: 'use the information and documents I share to provide the deal support I have engaged Businezexcellence StartX LLP for.',
  },
  {
    id: 'security',
    title: 'Keeping the website safe',
    where: 'Every visit',
    data: ['IP address', 'Browser and device type', 'Pages requested and time of request'],
    purpose:
      'To deliver the website, prevent abuse and investigate security incidents. These are server logs kept by our hosting provider; we do not use them for advertising or profiling.',
    basis: 'Reasonable security safeguards required by Section 8(5) and Rule 6',
    consent: '',
    retention: 'Server logs are kept only for the short period our hosting provider’s service retains them. Records of every form submission, consent and data request (including date, time and IP address) are kept for at least 1 year, as Rule 8(3) requires, and then deleted.',
  },
];

/** Section 8(2): Data Processors that handle personal data for us. */
export const processors = [
  { name: 'Vercel Inc.', role: 'Website hosting and server logs', location: 'Global (incl. USA)' },
  { name: 'Google LLC (Google Workspace)', role: 'Our business email: receives the forms you submit on this site (contact, early access, newsletter, data requests) and the emails you send us, and sends our replies and confirmations', location: 'Global (incl. USA)' },
  { name: 'Google LLC (Google Fonts)', role: 'Delivers the typefaces used on this site, only if you allow it in Privacy choices; receives your IP address and browser details', location: 'Global (incl. USA)' },
] as const;

export const rights = [
  { id: 'access', title: 'Know what we hold', law: 'Section 11', text: 'Get a summary of your personal data, how we process it, and who we have shared it with.' },
  { id: 'correction', title: 'Correct or update', law: 'Section 12', text: 'Fix anything that is wrong, incomplete or out of date.' },
  { id: 'erasure', title: 'Delete your data', law: 'Section 12', text: 'Ask us to erase your data when it is no longer needed or you withdraw consent.' },
  { id: 'withdraw', title: 'Withdraw consent', law: 'Section 6(4)', text: 'Withdraw any consent at any time, as easily as you gave it. Processing for that purpose stops.' },
  { id: 'nominate', title: 'Nominate someone', law: 'Section 14', text: 'Name a person who can exercise your rights if you die or become unable to.' },
  { id: 'grievance', title: 'Raise a grievance', law: 'Section 13', text: 'Complain to our Grievance Officer, and then to the Data Protection Board of India if needed.' },
] as const;

export type RightId = (typeof rights)[number]['id'];

/** What a form stores alongside the data, so we can prove consent later (Section 6(10)). */
export type ConsentRecord = {
  noticeVersion: string;
  purposes: Purpose['id'][];
  ageConfirmed: true;
  givenAt: string; // ISO timestamp
  page: string;
};

export function makeConsentRecord(ids: Purpose['id'][], page: string): ConsentRecord {
  return {
    noticeVersion: NOTICE_VERSION,
    purposes: ids,
    ageConfirmed: true,
    givenAt: new Date().toISOString(),
    page,
  };
}
