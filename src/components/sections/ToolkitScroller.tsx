'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { toolkit } from '@/lib/site';
import { SplitReveal } from '@/components/ui/TextEffects';
import { Icon } from '@/components/ui/Icons';
import styles from './ToolkitScroller.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Founder toolkit: a normal grid of cards that fade up as they come into view.
 * (No pinning or sideways scrolling, so the page always scrolls normally.)
 */
export default function ToolkitScroller() {
  return (
    <section className={styles.section} id="toolkit" data-section="toolkit">
      <div className={styles.head}>
        <motion.div
          className="eyebrow eyebrow-light"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
        >
          {toolkit.eyebrow}
        </motion.div>
        <SplitReveal text={toolkit.title} className={styles.title} accentClassName="accent-light" />
        <p className={styles.sub}>{toolkit.text}</p>
      </div>

      <div className={styles.grid}>
        {toolkit.items.map((it, i) => (
          <motion.article
            key={it.title}
            className={`${styles.card} ${styles[it.tone]}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease }}
          >
            <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.icon}>
              <Icon name={it.icon} size={30} stroke={1.5} />
            </span>
            <h3 className={styles.cardTitle}>
              <Link href={it.href} className="stretch" data-cursor="Open">{it.title}</Link>
            </h3>
            <p className={styles.cardText}>{it.text}</p>
            <span className={`more-link ${styles.more}`}>Open the free tool →</span>
            <svg className={styles.wave} viewBox="0 0 300 80" fill="none" aria-hidden="true">
              <path d="M0 60 C 60 20, 120 80, 180 40 S 270 10, 300 30" stroke="currentColor" strokeWidth="1.2" />
              <path d="M0 70 C 60 30, 120 90, 180 50 S 270 20, 300 40" stroke="currentColor" strokeWidth="1" opacity=".5" />
            </svg>
          </motion.article>
        ))}
      </div>
      <div className={styles.allTools}>
        <Link href="/tools" className="btn btn-primary">See all 8 free tools</Link>
      </div>
    </section>
  );
}
