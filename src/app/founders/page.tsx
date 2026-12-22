import type { Metadata } from 'next';
import PageHero from '@/components/page/PageHero';
import FeatureRows from '@/components/page/FeatureRows';
import FeatureGrid from '@/components/page/FeatureGrid';
import DealSupport from '@/components/sections/DealSupport';
import Faq from '@/components/sections/Faq';
import CtaBand from '@/components/sections/CtaBand';
import DpdpResources from '@/components/page/DpdpResources';
import { foundersPage as p } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'For Founders',
  description:
    'Raise with focus: one profile, a ranked and explainable investor shortlist, and warm introductions. Free during early access.',
  alternates: { canonical: '/founders' },
};

export default function FoundersPage() {
  return (
    <main>
      <PageHero {...p.hero} />
      <FeatureRows rows={p.rows} />
      <DealSupport />
      <FeatureGrid id="founder-tools" {...p.toolkit} />
      <DpdpResources set="founders" />
      <Faq items={p.faq} title="Founder *questions.*" />
      <CtaBand />
    </main>
  );
}
