'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { aiMatching } from '@/lib/site';
import { SlideIn, SplitReveal } from '@/components/ui/TextEffects';
import { ArrowRight } from '@/components/ui/Icons';
import styles from './AiMatching.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* The same five factors and weights as the Investor fit score tool. */
const FACTORS = [
  { key: 'stage', label: 'Stage', w: 30, partial: 45, hint: ['They invest at your stage', 'Adjacent stage', 'Outside their stage'] },
  { key: 'sector', label: 'Sector', w: 25, partial: 50, hint: ['Inside their thesis', 'Partial overlap', 'No overlap'] },
  { key: 'ticket', label: 'Cheque size', w: 20, partial: 50, hint: ['Fits your round', 'A stretch', 'Far off'] },
  { key: 'geo', label: 'Geography', w: 15, partial: 0, hint: ['They invest in India', '', 'Not in India'] },
  { key: 'esg', label: 'ESG focus', w: 10, partial: 50, hint: ['Matches', 'Slightly higher bar', 'Core for them, not you'] },
] as const;

type Level = 0 | 1 | 2; // 0 = fits, 1 = partly, 2 = no
const LEVELS = ['Fits', 'Partly', 'No'];
const R = 52;
const CIRC = 2 * Math.PI * R;

export default function AiMatching() {
  const [levels, setLevels] = useState<Level[]>([0, 0, 1, 0, 0]);

  const scores = FACTORS.map((f, i) => (levels[i] === 0 ? 100 : levels[i] === 1 ? f.partial : 0));
  const total = Math.round(FACTORS.reduce((a, f, i) => a + (scores[i] * f.w) / 100, 0));
  const blocker = scores[0] === 0 || scores[1] === 0 || scores[2] === 0;
  const verdict = blocker ? 'Skip for now' : total >= 75 ? 'Strong fit' : total >= 55 ? 'Possible' : 'Weak fit';
  const tone = blocker || total < 55 ? styles.bad : total >= 75 ? styles.good : styles.warn;

  const set = (i: number, v: Level) => setLevels((l) => l.map((x, j) => (j === i ? v : x)) as Level[]);

  return (
    <section data-section="ai-matching" id="ai-matching" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <SlideIn from="left" className="eyebrow">
            {aiMatching.eyebrow}
          </SlideIn>
          <SplitReveal text={aiMatching.title} className={styles.title} accentClassName="accent" delay={0.1} />
          <SlideIn from="left" delay={0.2}>
            <p className={styles.text}>{aiMatching.text}</p>
          </SlideIn>
          <ul className={styles.points}>
            {aiMatching.points.map((p) => (
              <li key={p} className={styles.point}>
                <span className={styles.check} aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <SlideIn from="left" delay={0.4}>
            <a href={aiMatching.cta.href} className={`btn btn-ghost ${styles.cta}`}>
              {aiMatching.cta.label} <ArrowRight className="arrow" />
            </a>
          </SlideIn>
        </div>

        <SlideIn from="right" distance={80} className={styles.cardCol}>
          <div className={styles.card} role="group" aria-label="Investor fit score">
            <div className={styles.cardHead}>
              <span className={styles.cardTitle}>How well does this investor fit?</span>
              <span className={styles.sampleTag}>Live · try it</span>
            </div>

            <div className={styles.rows}>
              {FACTORS.map((f, i) => (
                <div key={f.key} className={styles.row}>
                  <div className={styles.rowLabel}>
                    <span>{f.label}</span>
                    <small className="num">{f.w}%</small>
                  </div>
                  <div className={styles.seg} role="radiogroup" aria-label={f.label}>
                    {LEVELS.map((lv, v) =>
                      f.key === 'geo' && v === 1 ? null : (
                        <button
                          key={lv}
                          type="button"
                          role="radio"
                          aria-checked={levels[i] === v}
                          className={levels[i] === v ? styles.segOn : ''}
                          onClick={() => set(i, v as Level)}
                        >
                          {lv}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.result}>
              <div className={styles.ring}>
                <svg width="124" height="124" viewBox="0 0 124 124" aria-hidden="true">
                  <circle cx="62" cy="62" r={R} fill="none" stroke="#2A3130" strokeWidth="8" />
                  <motion.circle
                    cx="62"
                    cy="62"
                    r={R}
                    fill="none"
                    className={tone}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={CIRC}
                    transform="rotate(-90 62 62)"
                    animate={{ strokeDashoffset: CIRC * (1 - total / 100) }}
                    initial={false}
                    transition={{ duration: 0.8, ease }}
                  />
                </svg>
                <div className={styles.ringLabel}>
                  <span className={`num ${styles.ringNum}`} aria-live="polite">{total}</span>
                  <span className={styles.ringCap}>of 100</span>
                </div>
              </div>
              <div>
                <div className={styles.verdict}>{verdict}</div>
                <p className={styles.verdictText}>
                  {blocker
                    ? 'Stage, sector or cheque size is a deal-breaker. Most investors pass.'
                    : FACTORS.map((f, i) => f.hint[levels[i]]).filter(Boolean).slice(0, 3).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </SlideIn>
      </div>
    </section>
  );
}
