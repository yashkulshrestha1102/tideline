'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { hero } from '@/lib/site';
import { ArrowRight } from '@/components/ui/Icons';
import OrbitField from '@/components/effects/OrbitField';
import styles from './Hero.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const visY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const visOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);

  const line = (delay: number) => ({
    initial: { y: '105%' },
    animate: { y: '0%' },
    transition: { duration: 1.2, delay, ease },
  });
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <div data-section="hero" ref={ref} className={styles.wrap} id="top">
      {/* ---------- Artwork ---------- */}
      <motion.div
        className={styles.visual}
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.1, ease }}
      >
        <motion.div className={styles.parallax} style={{ y: visY, opacity: visOpacity }}>
          <OrbitField variant="home" />
        </motion.div>
      </motion.div>

      {/* ---------- Copy ---------- */}
      <section className={styles.hero}>
        <motion.div className={styles.copy} style={{ y: copyY }}>
          <motion.div className="eyebrow" {...rise(0.2)}>
            {hero.eyebrow}
          </motion.div>

          <h1 className={styles.title}>
            <span className={styles.mask}>
              <motion.span className={styles.lineIn} {...line(0.35)}>
                {hero.titleLine1}
              </motion.span>
            </span>
            <span className={styles.mask}>
              <motion.span className={styles.lineIn} {...line(0.5)}>
                {hero.titleLine2}
                <span className={styles.dot}>.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p className={styles.sub} {...rise(0.75)}>
            {hero.subtitle}
          </motion.p>

          <motion.div className={styles.ctas} {...rise(0.9)}>
            <a href={hero.primaryCta.href} className={`btn btn-primary ${styles.ctaMain}`}>
              {hero.primaryCta.label} <ArrowRight size={20} className="arrow" />
            </a>
            <a href={hero.secondaryCta.href} className={`btn btn-ghost ${styles.ctaGhost}`}>
              {hero.secondaryCta.label}
            </a>
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
}
