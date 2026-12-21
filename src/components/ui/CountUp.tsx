'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// useLayoutEffect on the client (runs before paint), useEffect on the server.
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
import { animate, useInView, useReducedMotion } from 'framer-motion';

type Props = {
  to: number;
  duration?: number;
  delay?: number;
  suffix?: string;
  className?: string;
  /** Start value (e.g. a year counts up from a few years before). */
  from?: number;
  /** Use thousands separators (off for years). */
  group?: boolean;
};

/** Counts from 0 to `to` the first time it scrolls into view. */
export default function CountUp({ to, duration = 1.8, delay = 0, suffix = '', className, from = 0, group = true }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  // Start with the real number so search engines and no-JS visitors see it.
  const [value, setValue] = useState(to);
  const started = useRef(false);

  useIsoLayoutEffect(() => {
    if (!reduce && !started.current) setValue(from);
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    started.current = true;
    const controls = animate(from, to, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration, delay, from]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {group ? Math.round(value).toLocaleString('en-US') : Math.round(value)}
      {suffix}
    </span>
  );
}
