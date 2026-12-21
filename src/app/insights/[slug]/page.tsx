import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CtaBand from '@/components/sections/CtaBand';
import { articles, getArticle, type ArticleBlock } from '@/lib/articles';
import { siteUrl } from '@/lib/siteUrl';
import s from './article.module.css';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: { type: 'article', title: a.title, description: a.description, publishedTime: a.published, images: ['/og-image.jpg'] },
    twitter: { card: 'summary_large_image', title: a.title, description: a.description, images: ['/og-image.jpg'] },
  };
}

const fmt = (iso: string) =>
  new Date(`${iso}T12:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

function Block({ b }: { b: ArticleBlock }) {
  switch (b.type) {
    case 'h2':
      return <h2>{b.text}</h2>;
    case 'ul':
      return <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case 'ol':
      return <ol>{b.items.map((i) => <li key={i}>{i}</li>)}</ol>;
    case 'tip':
      return (
        <aside className={s.tip}>
          <b>{b.title}</b>
          <p>{b.text}</p>
        </aside>
      );
    default:
      return <p>{b.text}</p>;
  }
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return notFound();

  const related = articles.filter((x) => x.slug !== a.slug).sort((x, y) => Number(y.cat === a.cat) - Number(x.cat === a.cat)).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.published,
    dateModified: a.published,
    mainEntityOfPage: `${siteUrl}/insights/${a.slug}`,
    image: `${siteUrl}/og-image.jpg`,
    author: { '@type': 'Organization', name: 'Raisedesk', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Businezexcellence StartX LLP', logo: { '@type': 'ImageObject', url: `${siteUrl}/icon-512.png` } },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={s.article}>
        <header className={s.head}>
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <Link href="/insights">Insights</Link> <span>/</span> <span>{a.cat}</span>
          </nav>
          <span className={s.cat}>{a.cat}</span>
          <h1 className={s.title}>{a.title}</h1>
          <p className={s.lede}>{a.description}</p>
          <p className={s.meta}>
            By the Raisedesk team · <time dateTime={a.published}>{fmt(a.published)}</time> · {a.mins} min read
          </p>
        </header>
        <div className={s.body}>
          {a.body.map((b, i) => (
            <Block key={i} b={b} />
          ))}
        </div>
      </article>

      <section className={s.related} aria-labelledby="related-title">
        <h2 id="related-title">Keep reading</h2>
        <div className={s.relatedGrid}>
          {related.map((r) => (
            <Link key={r.slug} href={`/insights/${r.slug}`} className={s.card} data-cursor="Read">
              <span className={s.cat}>{r.cat}</span>
              <b>{r.title}</b>
              <small>{r.mins} min read</small>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
