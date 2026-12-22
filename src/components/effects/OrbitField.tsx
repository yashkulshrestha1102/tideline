'use client';

import { useReducedMotion } from 'framer-motion';
import styles from './OrbitField.module.css';

/**
 * Raisedesk's own hero graphic, drawn from the logo's orbit + dot.
 * Five rings = the five fit factors. Investor dots drift on each ring; a match
 * is the line where one investor clears every ring and reaches the founder.
 * Pure SVG + CSS: no image file, sharp at any size.
 */

export type OrbitVariant = 'home' | 'founders' | 'investors' | 'platform' | 'quiet';

const RINGS = [
  { r: 74, label: 'Stage', dur: 70, dots: 3 },
  { r: 124, label: 'Sector', dur: 95, dots: 5 },
  { r: 174, label: 'Ticket size', dur: 120, dots: 7 },
  { r: 224, label: 'Geography', dur: 150, dots: 9 },
  { r: 274, label: 'ESG', dur: 190, dots: 11 },
];

// Deterministic pseudo-random so server and client render the same dots.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const C = 300;
const rad = (deg: number) => (deg * Math.PI) / 180;

const MATCHES: Record<OrbitVariant, number[]> = {
  home: [-32],
  founders: [-32, 18, 142],
  investors: [-32],
  platform: [-32, 200],
  quiet: [],
};

export default function OrbitField({ variant = 'home', className = '' }: { variant?: OrbitVariant; className?: string }) {
  const reduce = useReducedMotion();
  const matches = MATCHES[variant];
  const dense = variant === 'investors';

  return (
    <svg
      className={`${styles.svg} ${reduce ? styles.still : ''} ${className}`}
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="rdOrbitCore" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#2FD4B6" stopOpacity=".28" />
          <stop offset="1" stopColor="#2FD4B6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rdOrbitRay" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F4715D" />
          <stop offset="1" stopColor="#2FD4B6" />
        </linearGradient>
      </defs>

      <circle cx={C} cy={C} r="120" fill="url(#rdOrbitCore)" />

      {/* Rings, labels and drifting investor dots */}
      {RINGS.map((ring, ri) => {
        const count = dense ? ring.dots * 2 : ring.dots;
        return (
          <g key={ring.label}>
            <circle cx={C} cy={C} r={ring.r} className={styles.ring} />
            <text x={C + 8} y={C - ring.r - 7} className={styles.label}>
              {String(ri + 1).padStart(2, '0')} {ring.label}
            </text>
            <g
              className={styles.spin}
              style={{ animationDuration: `${ring.dur}s`, animationDirection: ri % 2 ? 'reverse' : 'normal' }}
            >
              {Array.from({ length: count }, (_, i) => {
                const a = (360 / count) * i + rand(ri * 31 + i) * 24 + ri * 11;
                const size = 2.2 + rand(ri * 7 + i) * 2.4;
                return (
                  <circle
                    key={i}
                    cx={C + Math.cos(rad(a)) * ring.r}
                    cy={C + Math.sin(rad(a)) * ring.r}
                    r={size}
                    className={styles.dot}
                  />
                );
              })}
            </g>
          </g>
        );
      })}

      {/* Matches: one investor that clears all five rings */}
      {matches.map((deg, mi) => {
        const end = RINGS[RINGS.length - 1].r;
        const x2 = C + Math.cos(rad(deg)) * end;
        const y2 = C + Math.sin(rad(deg)) * end;
        return (
          <g key={deg} className={styles.match} style={{ animationDelay: `${0.6 + mi * 0.5}s` }}>
            <line x1={C} y1={C} x2={x2} y2={y2} stroke="url(#rdOrbitRay)" strokeWidth="1.6" className={styles.ray} />
            {RINGS.map((ring) => (
              <circle
                key={ring.r}
                cx={C + Math.cos(rad(deg)) * ring.r}
                cy={C + Math.sin(rad(deg)) * ring.r}
                r="3.4"
                className={styles.hit}
              />
            ))}
            <circle cx={x2} cy={y2} r="9" className={styles.investor} />
            <circle cx={x2} cy={y2} r="16" className={styles.pulse} />
          </g>
        );
      })}

      {/* The founder at the centre: the logo's coral dot */}
      <circle cx={C} cy={C} r="11" className={styles.founder} />
      <circle cx={C} cy={C} r="22" className={styles.founderRing} />
    </svg>
  );
}
