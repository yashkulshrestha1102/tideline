import { jsonLd } from '@/lib/jsonld';
import Link from 'next/link';
import CtaBand from '@/components/sections/CtaBand';
import { Icon } from '@/components/ui/Icons';
import { tools, type ToolInfo } from '@/lib/tools';
import s from './tools.module.css';

/** Shared page frame for every tool: header, the tool itself, how-to, related tools. */
export default function ToolShell({ tool, children }: { tool: ToolInfo; children: React.ReactNode }) {
  const related = tools.filter((t) => t.slug !== tool.slug).slice(0, 3);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.title,
    description: tool.description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@type': 'Organization', name: 'Businezexcellence StartX LLP' },
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <section className={s.head}>
        <div className={s.headInner}>
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <Link href="/tools">Tools</Link> <span>/</span> <span>{tool.title}</span>
          </nav>
          <span className={s.headIcon}>
            <Icon name={tool.icon} size={26} />
          </span>
          <h1 className={s.title}>{tool.title}</h1>
          <p className={s.lede}>{tool.description}</p>
          <p className={s.badge}>Free · No sign-up · Runs in your browser, nothing is sent to us</p>
        </div>
      </section>

      <section className={s.toolWrap}>{children}</section>

      <section className={s.how}>
        <div className={s.howInner}>
          <h2>How to use it</h2>
          <ol>
            {tool.how.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ol>
          <p className={s.disclaimer}>
            Results are estimates for planning only and are not financial, legal or investment advice.
          </p>
        </div>
      </section>

      <section className={s.related}>
        <div className={s.howInner}>
          <h2>More free tools</h2>
          <div className={s.relatedGrid}>
            {related.map((t) => (
              <Link key={t.slug} href={`/tools/${t.slug}`} className={s.relCard} data-cursor="Open">
                <Icon name={t.icon} size={22} />
                <b>{t.title}</b>
                <small>{t.short}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
