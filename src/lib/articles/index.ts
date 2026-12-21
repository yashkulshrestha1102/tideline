import { investorList, warmIntros } from './fundraising';
import { dilution, runway } from './finance';
import { firstMeeting, impactMetrics } from './investors-esg';
import { dpdpForFundraising, shaClauses, termSheet } from './legal';
import { dueDiligence, investorUpdates, pitchDeck } from './more';
import type { Article } from './types';

export type { Article, ArticleBlock } from './types';

// Related free tools for the first six articles.
investorList.tools = ['investor-fit', 'pitch-deck-checklist'];
runway.tools = ['runway-calculator', 'unit-economics'];
firstMeeting.tools = ['pitch-deck-checklist', 'investor-fit'];
impactMetrics.tools = ['esg-tracker', 'investor-update-generator'];
warmIntros.tools = ['investor-fit', 'investor-update-generator'];
dilution.tools = ['dilution-calculator', 'data-room-checklist'];

/** All Insights articles, in display order. */
export const articles: Article[] = [
  investorList,
  termSheet,
  runway,
  pitchDeck,
  shaClauses,
  firstMeeting,
  dueDiligence,
  dpdpForFundraising,
  dilution,
  investorUpdates,
  warmIntros,
  impactMetrics,
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const articleCategories = ['All', 'Fundraising', 'Legal', 'Finance', 'Investors', 'ESG'] as const;
