export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'tip'; title: string; text: string }
  | { type: 'links'; title: string; items: { label: string; href: string; note?: string }[] };

export type Article = {
  slug: string;
  cat: 'Fundraising' | 'Investors' | 'Finance' | 'ESG' | 'Legal';
  title: string;
  description: string;
  mins: number;
  published: string; // ISO date
  featured?: boolean;
  /** slugs of free tools related to this article */
  tools?: string[];
  body: ArticleBlock[];
};
