'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { dealSupport as d } from '@/lib/site';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { ArrowRight, Icon } from '@/components/ui/Icons';
import styles from './DealSupport.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** "Businezexcellence makes founders' life easy": transaction, investor talks, SHA review, calls on the founder's behalf. */
export default function DealSupport() {
  return (
    <section data-section="deal-support" id="deal-support" className={`section-pad ${styles.section}`}>
      <div className="inner">
        <SectionHeading eyebrow={d.eyebrow} title={d.title} align="center" />
        <motion.p
          className={styles.lead}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
        >
          {d.text}
        </motion.p>

        <ol className={styles.grid}>
          {d.items.map((it, i) => (
            <li key={it.title} className={styles.cell}>
              <SpotlightCard tone={i % 2 ? 'teal' : 'dark'} delay={i * 0.08} className={`${styles.card} ${i % 2 ? styles.onTeal : ''}`}>
                <div className={styles.top}>
                  <span className={styles.icon}>
                    <Icon name={it.icon} size={24} />
                  </span>
                  <span className={styles.num}>0{i + 1}</span>
                </div>
                <h3 className={styles.title}>
                  <Link href={it.href} className="stretch" data-cursor="Open">{it.title}</Link>
                </h3>
                <p className={styles.text}>{it.text}</p>
                <span className={`more-link ${styles.more}`}>How it works →</span>
              </SpotlightCard>
            </li>
          ))}
        </ol>

        <motion.div
          className={styles.foot}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <div className={styles.ctas}>
            <Link href={d.primary.href} className={`btn btn-primary ${styles.btn}`}>
              {d.primary.label} <ArrowRight className="arrow" />
            </Link>
            <Link href={d.secondary.href} className={`btn btn-ghost ${styles.btn}`}>
              {d.secondary.label}
            </Link>
          </div>
          <p className={styles.note}>{d.note}</p>
        </motion.div>
      </div>
    </section>
  );
}
