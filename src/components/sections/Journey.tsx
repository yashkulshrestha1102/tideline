'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { journey } from '@/lib/site';
import { ChevronDown } from '@/components/ui/Icons';
import styles from './Journey.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Journey() {
  const inView = { once: true, margin: '-80px' } as const;
  const draw = (delay = 0, origin: 'left' | 'right' = 'left') => ({
    style: { transformOrigin: origin },
    initial: { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: inView,
    transition: { duration: 1.2, delay, ease },
  });

  return (
    <section data-section="journey" id="journey" className={styles.section}>
      <div className={styles.topLine} />

      <div className={styles.inner}>
        <motion.div
          className={`eyebrow eyebrow-center ${styles.eyebrow}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1, ease }}
        >
          {journey.eyebrow}
        </motion.div>

        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1.1, delay: 0.1, ease }}
        >
          {journey.title}
        </motion.h2>

        <div className={styles.steps}>
          {journey.steps.map((s, i) => (
            <Fragment key={s.title}>
              {i > 0 && (
                <div className={styles.connector} aria-hidden="true">
                  <motion.div className={styles.link} {...draw(0.3 + i * 0.25)}>
                    <i style={{ animationDelay: `${i * 1.5}s` }} />
                  </motion.div>
                </div>
              )}
              <motion.div
                className={styles.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 1, delay: 0.2 + i * 0.18, ease }}
              >
                <div className={styles.stepNum}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.who}>{s.who}</span>
                </div>
                <h3 className={styles.stepTitle}>
                  <Link href={s.href} className="stretch" data-cursor="Open">{s.title}</Link>
                </h3>
                <p className={styles.stepText}>{s.text}</p>
              </motion.div>
            </Fragment>
          ))}
        </div>

        <div className={styles.footer}>
          <motion.span className={styles.footLine} {...draw(0.4, 'right')} />
          <a href="#ai-matching" className={styles.scrollBtn} aria-label="Scroll to next section">
            <ChevronDown />
          </a>
          <motion.span className={`${styles.footLine} ${styles.footLineR}`} {...draw(0.4)} />
        </div>
      </div>
    </section>
  );
}
