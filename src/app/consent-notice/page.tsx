import type { Metadata } from 'next';
import PageHero from '@/components/page/PageHero';
import NoticeViewer from '@/components/privacy/NoticeViewer';
import { dpdp, dpdpSection } from '@/lib/dpdpa';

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
      <section className="section-pad" style={{ paddingTop: 0 }} aria-labelledby="notice-law">
        <div className="inner" style={{ maxWidth: 880 }}>
          <h2 id="notice-law" style={{ fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: 30, margin: 0 }}>The law behind this notice</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: 16 }}>
            We give this notice under <a href={dpdpSection(5)} style={{ color: 'var(--mint)' }}>Section 5 of the DPDP Act</a> and ask for consent as{' '}
            <a href={dpdpSection(6)} style={{ color: 'var(--mint)' }}>Section 6</a> requires: free, specific, informed and as easy to withdraw as to give.
            Our sister site explains the <a href={dpdp.lawfulProcessing} style={{ color: 'var(--mint)' }}>lawful grounds for processing personal data</a>,
            how <a href={dpdp.consentManagers} style={{ color: 'var(--mint)' }}>consent managers</a> will work in India, and what a good{' '}
            <a href={dpdp.consentPlatform} style={{ color: 'var(--mint)' }}>consent management set-up</a> looks like.
          </p>
        </div>
      </section>
    </main>
  );
}
