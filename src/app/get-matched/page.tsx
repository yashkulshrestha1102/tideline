import type { Metadata } from 'next';
import MatchWizard from '@/components/forms/MatchWizard';

export const metadata: Metadata = {
  title: 'Get matched',
  description:
    'Apply for Raisedesk early access in four short steps. Our team reviews every profile and emails your matches.',
  alternates: { canonical: '/get-matched' },
};

export default function GetMatchedPage() {
  return (
    <main>
      <MatchWizard />
    </main>
  );
}
