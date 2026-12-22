import type { Metadata } from 'next';
import PageHero from '@/components/page/PageHero';
import ArticleGrid from '@/components/page/ArticleGrid';
import CtaBand from '@/components/sections/CtaBand';
import DpdpResources from '@/components/page/DpdpResources';
import { insightsPage as p } from '@/lib/pages';
import { articleCategories, articles } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Practical guides on raising capital for founders and investors: investor lists, runway, first meetings, dilution and impact metrics.',
  alternates: { canonical: '/insights' },
};

export default function InsightsPage() {
  return (
    <main>
      <PageHero {...p.hero} compact flip />
      <ArticleGrid categories={articleCategories} articles={articles} />
      <DpdpResources set="insights" />
      <CtaBand />
    </main>
  );
}
