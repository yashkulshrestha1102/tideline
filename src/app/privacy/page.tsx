import { dpdp, dpdpRule, dpdpSection } from '@/lib/dpdpa';
import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { type LegalSection } from '@/components/page/LegalPage';
import { GrievanceCard, ProcessorTable, PurposeList } from '@/components/privacy/PrivacyBlocks';
import { NOTICE_EFFECTIVE, board, fiduciary, grievanceOfficer as g } from '@/lib/privacy';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description:
    'How Raisedesk, a product of Businezexcellence StartX LLP, collects, uses, keeps and protects personal data under India’s Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025.',
  alternates: { canonical: '/privacy' },
};

const sections: LegalSection[] = [
  {
    title: 'Who we are',
    body: `${fiduciary.product} is a product of ${fiduciary.name} (“we”, “us”). For the personal data described in this policy we are the Data Fiduciary under the Digital Personal Data Protection Act, 2023 (“DPDP Act”) and the Digital Personal Data Protection Rules, 2025 (“DPDP Rules”). This policy explains what we collect, why, how long we keep it, who we share it with and how you can use your rights.`,
  },
  {
    title: 'What we collect and why',
    body: 'We collect only the data needed for each purpose below, and we ask for your consent for each purpose separately. Nothing is collected until you submit a form, except the basic server logs every website needs to work securely.',
    content: <PurposeList />,
  },
  {
    title: 'Consent',
    bullets: [
      'Every form shows a clear, unticked consent checkbox for its specific purpose. We never use pre-ticked boxes, and we never treat simply using the website as consent.',
      'Optional purposes, such as the monthly newsletter, have their own separate checkbox. Saying no to them does not stop you from using Raisedesk.',
      'Before you consent you can read our Consent Notice in English or in any of the 22 languages of the Eighth Schedule to the Constitution.',
      'We keep a record of each consent: the notice version, the purposes, and the date and time, so that we can show how and when you consented (Section 6(10)).',
    ],
    content: (
      <p>
        Read the <Link href="/consent-notice">Consent Notice</Link> in your language.
      </p>
    ),
  },
  {
    title: 'Withdrawing consent',
    body: 'You can withdraw any consent at any time, and it is as easy as giving it. Use the request form on our Your data rights page, email our Grievance Officer, or use the unsubscribe link in any newsletter. Once you withdraw, we stop processing your data for that purpose within a reasonable time and delete it unless the law requires us to keep it. Withdrawal does not affect processing that happened before it.',
    content: (
      <p>
        <Link href="/your-rights">Withdraw consent or make a request →</Link>
      </p>
    ),
  },
  {
    title: 'Your rights',
    bullets: [
      'Access (Section 11): a summary of your personal data, the processing we do, and the identities of the Data Fiduciaries and Data Processors we have shared it with, with a description of what was shared.',
      'Correction and erasure (Section 12): correct, complete or update your data, or ask us to erase data we no longer need.',
      'Grievance redressal (Section 13): a quick way to raise a complaint with our Grievance Officer.',
      'Nomination (Section 14): name another person to exercise your rights if you die or become unable to.',
    ],
    content: (
      <p>
        Make a request on the <Link href="/your-rights">Your data rights</Link> page. We may ask you to confirm your identity before acting, so that we never hand your data to someone else.
      </p>
    ),
  },
  {
    title: 'Who we share data with',
    body: 'We never sell personal data and we do not share it for advertising. The list below names every Data Processor we use today; we update it before adding a new one. Introductions between founders and investors happen only after you approve them, and then only the profile details you choose to share are sent. We use the Data Processors below under written contracts that require them to protect the data and use it only on our instructions (Section 8(2)). We may also disclose data where a law or a lawful order of a court or government authority requires it.',
    content: <ProcessorTable />,
  },
  {
    title: 'Data outside India',
    body: 'Some of our processors store or handle data on servers outside India. We transfer personal data outside India only as permitted by Section 16 of the DPDP Act and never to a country the Central Government has restricted.',
  },
  {
    title: 'Cookies, storage and Privacy choices',
    bullets: [
      'We use no advertising cookies, analytics trackers or tracking pixels, and we do not build profiles of visitors.',
      'On your first visit a Privacy choices panel asks, purpose by purpose, before anything optional loads. Reject is as easy as Accept.',
      'Strictly necessary (always on): hosting, security logs, and remembering your choice. Your choice is saved only in your own browser (local storage, key “rd-consent”) with a receipt number, the date and the notice version. We set no cookies.',
      'Fonts from Google (optional): our typefaces load from Google Fonts only if you say yes. If you say no, the site uses your device’s own fonts and nothing is sent to Google.',
      'You can change or withdraw your choice at any time with the “Privacy choices” button at the bottom of every page. Withdrawing takes effect immediately.',
      'Our free tools (checklists and calculators) save your progress only in your own browser’s local storage. Nothing you type into a tool is sent to us, and you can clear it with the tool’s Reset button or your browser settings.',
      'If we ever add analytics or any other optional tool, it will appear in Privacy choices and stay off until you allow it.',
    ],
  },
  {
    title: 'How long we keep data',
    bullets: [
      'We keep each kind of data only as long as its purpose needs, as listed in “What we collect and why”.',
      'If an account or matching profile is inactive for 3 years, we erase it, and we email you at least 48 hours before we do so that you can log in or contact us to keep it (Rule 8).',
      'We keep records of processing — every form submission, consent record and data request, with its date, time and IP address — for at least 1 year as required by Rule 8(3), and then delete them.',
      'When a retention period ends, we delete the data or make it permanently anonymous, unless a law requires us to keep it longer.',
    ],
  },
  {
    title: 'How we protect data',
    bullets: [
      'Encryption of data in transit (HTTPS, with HSTS) and, for stored data, at rest.',
      'Strict browser security headers, including a Content Security Policy that blocks third-party scripts, and protection against framing (clickjacking).',
      'Forms protected against spam and abuse: input validation, size limits, rate limits and bot checks.',
      'Access to the mailbox that receives form submissions limited to named team members, with two-step verification.',
      'Logs and monitoring so that we can detect, investigate and fix unauthorised access.',
      'Backups and the ability to continue processing if data is lost or damaged.',
      'Contracts with every Data Processor that require the same safeguards (Rule 6).',
    ],
  },
  {
    title: 'If there is a data breach',
    body: 'If a personal data breach affects you, we will tell you without delay, in plain language, what happened, what it may mean for you, what we are doing about it, the steps you can take, and whom to contact. We will also report the breach to the Data Protection Board of India within the time the DPDP Rules require (Rule 7).',
  },
  {
    title: 'Children',
    body: 'Raisedesk is meant only for adults. You must be at least 18 years old to use our forms or create an account, and every form asks you to confirm this. We do not knowingly process the personal data of children. If you believe a child has given us their data, please contact our Grievance Officer and we will delete it.',
  },
  {
    title: 'Your duties',
    body: 'Under Section 15 of the DPDP Act, please give us accurate information, do not impersonate anyone, do not hide material information, and do not file false or frivolous grievances.',
  },
  {
    title: 'Grievance Officer',
    body: 'If you have a question or complaint about how we handle your personal data, contact our Grievance Officer. Please contact us first, so that we can fix the problem quickly.',
    content: <GrievanceCard />,
  },
  {
    title: 'Complaint to the Data Protection Board',
    content: (
      <p>
        If you are not satisfied with our response, or we do not resolve your grievance within the time above, you may complain to the{' '}
        <a href={board.url} target="_blank" rel="noreferrer">
          {board.name}
        </a>{' '}
        after using our grievance process, as provided in Section 13(3) of the DPDP Act.
      </p>
    ),
  },
  {
    title: 'Learn more about the DPDP Act',
    body: 'Our sister site, the Legal Galaxy DPDPA compliance hub by Businezexcellence StartX LLP, explains the law in plain language:',
    content: (
      <ul>
        <li><a href={dpdp.provisions}>Key provisions of the DPDP Act, 2023</a>, chapter by chapter</li>
        <li><a href={dpdpSection(5)}>Section 5: what a privacy notice must tell you</a></li>
        <li><a href={dpdpSection(6)}>Section 6: when consent is valid and how to withdraw it</a></li>
        <li><a href={dpdpSection(8)}>Section 8: general obligations of a Data Fiduciary</a> (security, accuracy, erasure)</li>
        <li><a href={dpdp.rights}>Your rights as a Data Principal</a> under <a href={dpdpSection(11)}>Section 11</a>, <a href={dpdpSection(12)}>12</a>, <a href={dpdpSection(13)}>13</a> and <a href={dpdpSection(14)}>14</a></li>
        <li><a href={dpdp.rules}>DPDP Rules, 2025 and their timelines</a>, including <a href={dpdpRule(3)}>Rule 3 on notices</a></li>
        <li><a href={dpdp.cookieConsent}>Cookies and website consent under the DPDP Act</a></li>
        <li><a href={dpdp.board}>The Data Protection Board of India</a> and <a href={dpdp.grievance}>how grievance redressal works</a></li>
        <li><a href={dpdp.penalties}>Penalties under the DPDP Act</a> and the <a href={dpdp.glossary}>DPDP glossary of key terms</a></li>
      </ul>
    ),
  },
  {
    title: 'Changes to this policy',
    body: `This version is effective from ${NOTICE_EFFECTIVE}. If we change how we use your data in a significant way, we will update this page and the Consent Notice, change the date, and where the law requires, ask for your consent again. Contact: ${g.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      crumb="Privacy policy"
      title="Privacy *policy.*"
      updated={NOTICE_EFFECTIVE}
      intro="How Raisedesk collects, uses, keeps and protects your personal data, and how to use your rights under India’s Digital Personal Data Protection Act, 2023."
      sections={sections}
      note={null}
    />
  );
}
