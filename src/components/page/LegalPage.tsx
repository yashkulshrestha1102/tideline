'use client';

import { motion } from 'framer-motion';
import PageHero from './PageHero';
import styles from './LegalPage.module.css';

export type LegalSection = {
  title: string;
  body?: string;
  bullets?: readonly string[];
  content?: React.ReactNode;
};

export default function LegalPage({ crumb, title, updated, intro, sections, note = 'This page is a starting template. Have it reviewed by your legal adviser before publishing.', children }: {
  note?: string | null;
  children?: React.ReactNode;
  crumb: string;
  title: string;
  updated: string;
  intro: string;
  sections: readonly LegalSection[];
}) {
  return (
    <main>
      <PageHero crumb={crumb} eyebrow={`Last updated · ${updated}`} title={title} text={intro} compact />
      <section data-section="legal" className={`section-pad ${styles.section}`}>
        <div className={styles.layout}>
          <nav className={styles.toc} aria-label="On this page">
            <div className={styles.tocTitle}>On this page</div>
            {sections.map((s, i) => (
              <a key={s.title} href={`#s${i + 1}`}>
                <span>{String(i + 1).padStart(2, '0')}</span> {s.title}
              </a>
            ))}
          </nav>
          <div className={styles.content}>
            {sections.map((s, i) => (
              <motion.article
                key={s.title}
                id={`s${i + 1}`}
                className={styles.block}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                {s.body && <p>{s.body}</p>}
                {s.bullets && (
                  <ul className={styles.bullets}>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {s.content}
              </motion.article>
            ))}
            {children}
            {note && <p className={styles.note}>{note}</p>}
          </div>
        </div>
      </section>
    </main>
  );
}
