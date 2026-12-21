import type { Metadata } from 'next';
import LegalPage from '@/components/page/LegalPage';

export const metadata: Metadata = { title: 'Terms of use' };

const sections = [
  { title: 'Acceptance', body: 'By creating an account or using Raisedesk you agree to these terms. If you use Raisedesk on behalf of an organisation, you confirm you are authorised to bind it.' },
  { title: 'Eligibility', body: 'You must be at least 18 years old to use Raisedesk. By using our forms or creating an account you confirm that you are 18 or older.' },
  { title: 'Your personal data', body: 'We process personal data as described in our Privacy policy and Consent Notice, in line with the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025. You can use your rights, withdraw consent or raise a grievance at any time on the Your data rights page (/your-rights).' },
  { title: 'The service', body: 'Raisedesk provides software to help founders and investors discover and connect with each other. We are not a broker, investment adviser or fund, and nothing on the platform is investment advice.' },
  { title: 'Your account', body: 'Keep your login details secure and the information you provide accurate. You are responsible for activity under your account.' },
  { title: 'Content you share', body: 'You keep ownership of everything you upload. You grant us a limited licence to host and display it only as needed to run the service for you.' },
  { title: 'Acceptable use', body: 'Do not misuse the platform, misrepresent yourself or your company, scrape data, or share another user’s confidential information without permission.' },
  { title: 'Fees', body: '[Add your fees, refund and cancellation terms here if you charge for the service.]' },
  { title: 'Liability', body: 'The service is provided “as is”. To the extent permitted by law, our liability is limited to the fees you paid in the 12 months before a claim.' },
  { title: 'Governing law', body: 'These terms are governed by the laws of India. Courts at [City] have exclusive jurisdiction.' },
];

export default function TermsPage() {
  return (
    <LegalPage
      crumb="Terms of use"
      title="Terms of *use.*"
      updated="[Date]"
      intro="The rules for using Raisedesk. Please read them carefully."
      sections={sections}
    />
  );
}
