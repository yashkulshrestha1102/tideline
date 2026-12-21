import { investorList, warmIntros } from './fundraising';
import { dilution, runway } from './finance';
import { firstMeeting, impactMetrics } from './investors-esg';
import type { Article } from './types';

export type { Article, ArticleBlock } from './types';

/** All Insights articles, in display order. */
export const articles: Article[] = [investorList, runway, firstMeeting, impactMetrics, warmIntros, dilution];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const articleCategories = ['All', 'Fundraising', 'Investors', 'Finance', 'ESG'] as const;
