import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/page/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import { Icon } from '@/components/ui/Icons';
import { tools } from '@/lib/tools';
import s from '@/components/tools/tools.module.css';

export const metadata: Metadata = {
  title: 'Free fundraising tools',
  description:
    'Free tools for founders and investors: runway calculator, unit economics, dilution and cap table, investor fit score, pitch deck and data room checklists, ESG tracker and investor update generator.',
  alternates: { canonical: '/tools' },
};

export default function ToolsPage() {
  return (
    <main>
      <PageHero
        orbit="home"
        crumb="Tools"
        eyebrow="Free founder toolkit"
        title="Free fundraising tools for founders"
        text="Eight free tools for founders and investors. No sign-up, and everything runs in your browser. Nothing you type is sent to us."
        compact
      />
      <section className={s.toolWrap}>
        <div className={s.panelWide}>
          <div className={s.relatedGrid}>
            {tools.map((t) => (
              <Link key={t.slug} href={`/tools/${t.slug}`} className={s.relCard} data-cursor="Open">
                <Icon name={t.icon} size={24} />
                <b>{t.title}</b>
                <small>{t.short}</small>
                <small style={{ color: 'var(--mint)', fontWeight: 600 }}>For {t.audience === 'Both' ? 'founders & investors' : t.audience.toLowerCase()} · Open tool →</small>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
