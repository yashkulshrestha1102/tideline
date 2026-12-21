import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/siteUrl';
import { articles } from '@/lib/articles';
import { tools } from '@/lib/tools';

const routes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: '/platform', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/founders', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/investors', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/get-matched', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/deal-support', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/tools', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/insights', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/consent-notice', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/your-rights', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${siteUrl}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
  const posts: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${siteUrl}/insights/${a.slug}`,
    lastModified: new Date(a.published),
    changeFrequency: 'yearly',
    priority: 0.6,
  }));
  const toolPages: MetadataRoute.Sitemap = tools.map((t) => ({
    url: `${siteUrl}/tools/${t.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));
  return [...pages, ...toolPages, ...posts];
}