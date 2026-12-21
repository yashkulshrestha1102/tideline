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
      <CtaBand />
    </main>
  );
}
