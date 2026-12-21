import type { Metadata } from 'next';
import PageHero from '@/components/page/PageHero';
import Statement from '@/components/sections/Statement';
import NumberBand from '@/components/page/NumberBand';
import FeatureGrid from '@/components/page/FeatureGrid';
import TeamGrid from '@/components/page/TeamGrid';
import CtaBand from '@/components/sections/CtaBand';
import { aboutPage as p } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Raisedesk is built by Businezexcellence StartX LLP, Noida, to make founder–investor fit visible, explainable and fast.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main>
      <PageHero {...p.hero} flip />
      <Statement eyebrow="Our mission" text={p.mission} />
      <NumberBand items={p.numbers} />
      <FeatureGrid {...p.values} dark />
      <TeamGrid team={p.team} />
      <FeatureGrid
        id="ecosystem"
        eyebrow="Also from Businezexcellence"
        title="More ways we *help* *founders.*"
        text="Raisedesk is one part of Businezexcellence StartX LLP. Our team also runs Legal Galaxy, India’s free DPDP Act compliance hub."
        items={[
          { icon: 'handshake', title: 'Deal support', text: 'Transactions, investor discussions, SHA review and calls on your behalf.', href: '/deal-support' },
          { icon: 'shield', title: 'DPDPA compliance hub', text: 'Plain-language guides to India’s Digital Personal Data Protection Act and Rules.', href: 'https://dpdpa.businezexcellence.com/' },
          { icon: 'target', title: 'DPDP readiness scorecard', text: 'A free self-assessment of how ready your startup is for the DPDP Act.', href: 'https://dpdpa.businezexcellence.com/scorecard' },
          { icon: 'book', title: 'Free DPDP Act course', text: 'Twenty modules with a certificate, for founders and teams.', href: 'https://dpdpa.businezexcellence.com/certificate-course' },
        ]}
      />
      <CtaBand />
    </main>
  );
}
