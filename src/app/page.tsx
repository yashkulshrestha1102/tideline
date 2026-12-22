import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import Journey from '@/components/sections/Journey';
import Statement from '@/components/sections/Statement';
import AiMatching from '@/components/sections/AiMatching';
import AudienceSplit from '@/components/sections/AudienceSplit';
import DealSupport from '@/components/sections/DealSupport';
import ToolkitScroller from '@/components/sections/ToolkitScroller';
import Stories from '@/components/sections/Stories';
import Faq from '@/components/sections/Faq';
import CtaBand from '@/components/sections/CtaBand';
import DpdpResources from '@/components/page/DpdpResources';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Journey />
      <Statement />
      <AiMatching />
      <AudienceSplit />
      <DealSupport />
      <ToolkitScroller />
      <Stories />
      <DpdpResources set="home" />
      <Faq />
      <CtaBand />
    </main>
  );
}
