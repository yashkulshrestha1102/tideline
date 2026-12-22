import type { Metadata } from 'next';
import PageHero from '@/components/page/PageHero';
import Timeline from '@/components/page/Timeline';
import FeatureRows from '@/components/page/FeatureRows';
import Faq from '@/components/sections/Faq';
import CtaBand from '@/components/sections/CtaBand';
import { platformPage as p } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'The Platform',
  description:
    'How Raisedesk works: AI-assisted founder–investor matching with transparent fit scores and double opt-in introductions. Now in early access.',
  alternates: { canonical: '/platform' },
};

export default function PlatformPage() {
  return (
    <main>
      <PageHero {...p.hero} orbit="platform" />
      <Timeline id="how-it-works" {...p.timeline} />
      <FeatureRows rows={p.rows} />
      <Faq items={p.faq} title="Platform questions" />
      <CtaBand />
    </main>
  );
}
