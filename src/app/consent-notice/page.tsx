import type { Metadata } from 'next';
import PageHero from '@/components/page/PageHero';
import NoticeViewer from '@/components/privacy/NoticeViewer';

export const metadata: Metadata = {
  title: 'Consent notice',
  description:
    'Raisedesk’s consent notice under the DPDP Act, 2023: what personal data we ask for and why, how to withdraw consent and complain. In English and all 22 Eighth Schedule languages.',
  alternates: { canonical: '/consent-notice' },
};

export default function ConsentNoticePage() {
  return (
    <main>
      <PageHero
        crumb="Consent notice"
        eyebrow="DPDP Act, 2023 · Section 5"
        title="Before you *say yes.*"
        text="What we ask for, why we need it, and how to change your mind. Read it in English or any of the 22 languages of the Eighth Schedule."
        compact
      />
      <NoticeViewer />
    </main>
  );
}
