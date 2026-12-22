import type { Metadata } from 'next';
import PageHero from '@/components/page/PageHero';
import FeatureRows from '@/components/page/FeatureRows';
import FeatureGrid from '@/components/page/FeatureGrid';
import Statement from '@/components/sections/Statement';
import CtaBand from '@/components/sections/CtaBand';
import { investorsPage as p } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'For Investors',
  description:
    'Thesis-matched, pre-screened startups for angels, funds and family offices. Free during early access.',
  alternates: { canonical: '/investors' },
};

export default function InvestorsPage() {
  return (
    <main>
      <PageHero {...p.hero} orbit="investors" />
      <FeatureRows rows={p.rows} />
      <FeatureGrid {...p.benefits} dark />
      <Statement />
      <CtaBand />
    </main>
  );
}
