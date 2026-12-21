export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'tip'; title: string; text: string };

export type Article = {
  slug: string;
  cat: 'Fundraising' | 'Investors' | 'Finance' | 'ESG';
  title: string;
  description: string;
  mins: number;
  published: string; // ISO date
  featured?: boolean;
  body: ArticleBlock[];
};
