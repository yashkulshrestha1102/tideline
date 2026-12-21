import type { Metadata } from 'next';
import LegalPage from '@/components/page/LegalPage';
import { NOTICE_EFFECTIVE, fiduciary, grievanceOfficer as g } from '@/lib/privacy';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'The terms for using Raisedesk, a product of Businezexcellence StartX LLP.',
  alternates: { canonical: '/terms' },
};

const sections = [
  { title: 'Who we are', body: `Raisedesk is a product of ${fiduciary.name}, ${fiduciary.address} (“we”, “us”). These terms apply to the website raisedesk.businezexcellence.com and to the Raisedesk service.` },
  { title: 'Acceptance', body: 'By using this website, submitting a form or joining early access you agree to these terms. If you use Raisedesk on behalf of an organisation, you confirm you are authorised to bind it.' },
  { title: 'Eligibility', body: 'You must be at least 18 years old to use Raisedesk. By using our forms you confirm that you are 18 or older.' },
  { title: 'Early access', body: 'Raisedesk is currently in early access. During this period our team reviews applications, prepares matches and arranges introductions by email. Features described on this website, such as member workspaces, the pitch room and the data room, are being rolled out in stages and may change. We may accept or decline early-access applications at our discretion.' },
  { title: 'The service is not investment advice', body: 'Raisedesk helps founders and investors discover and connect with each other. We are not a stock broker, investment adviser, research analyst, fund or intermediary registered with SEBI, and nothing on Raisedesk is investment advice or an offer to buy or sell securities. Content on this website is general information, not legal or tax advice; legal and company secretarial support is given only under a deal support engagement. Match scores are an aid to discovery, not a recommendation. Founders and investors must make their own decisions and do their own due diligence.' },
  { title: 'Deal support services', body: 'If you ask us for deal support (transaction support, discussions with investors, review of term sheets and shareholders’ agreements, or calls on your behalf), Businezexcellence StartX LLP provides it under a separate written engagement letter that sets out the scope, fees and responsibilities. We act on your behalf only within the written authority you give us, and the final decision on every term is always yours.' },
  { title: 'Introductions', body: 'We share a founder’s details with an investor, or an investor’s details with a founder, only after the person concerned approves the introduction. We do not guarantee that any introduction will lead to a meeting, an investment or any other outcome.' },
  { title: 'Your personal data', body: 'We process personal data as described in our Privacy policy and Consent Notice, in line with the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025. You can use your rights, withdraw consent or raise a grievance at any time on the Your data rights page.' },
  { title: 'Information you give us', body: 'Please give accurate, current information about yourself and your company or fund, and do not impersonate anyone. You keep ownership of everything you share with us and grant us a limited licence to use it only to run the service for you.' },
  { title: 'Acceptable use', body: 'Do not misuse the website or service: no false or misleading information, no scraping, no attempts to break security, no spam, and no sharing of another person’s confidential information without permission.' },
  { title: 'Fees', body: 'Matching and introductions are free during early access. Deal support is charged as agreed in its engagement letter. If we introduce paid plans, we will publish the fees and their refund and cancellation terms before they apply, and you will not be charged unless you agree.' },
  { title: 'Intellectual property', body: 'The Raisedesk name, logo, website design and content belong to Businezexcellence StartX LLP. You may share links to our pages, but please do not copy the site or its content without permission.' },
  { title: 'Liability', body: 'The website and service are provided “as is” and “as available”. To the fullest extent permitted by law, we are not liable for indirect or consequential losses, or for decisions you make based on a match or introduction. Nothing in these terms limits any liability that cannot be limited under Indian law.' },
  { title: 'Changes', body: 'We may update these terms. We will change the date at the top of this page and, for significant changes, tell early-access members by email.' },
  { title: 'Governing law', body: 'These terms are governed by the laws of India. Courts at Gautam Buddh Nagar (Noida), Uttar Pradesh have exclusive jurisdiction.' },
  { title: 'Contact', body: `Questions about these terms: ${g.email} or ${g.phone}.` },
];

export default function TermsPage() {
  return (
    <LegalPage
      crumb="Terms of use"
      title="Terms of *use.*"
      updated={NOTICE_EFFECTIVE}
      intro="The rules for using Raisedesk. Please read them carefully."
      sections={sections}
      note="If anything here is unclear, write to us before using the service."
    />
  );
}
