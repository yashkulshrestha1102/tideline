'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { statement } from '@/lib/site';
import { ScrollHighlight } from '@/components/ui/TextEffects';
import styles from './Statement.module.css';

export default function Statement({
  eyebrow = statement.eyebrow,
  text = statement.text,
}: { eyebrow?: string; text?: string }) {
  const ref = useRef<HTMLElement>(null);

  return (
    <section data-section="statement" ref={ref} className={styles.section} aria-label={eyebrow}>
      <div className={styles.inner}>
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow}
        </motion.div>
        <ScrollHighlight text={text} className={styles.text} accentClassName={styles.accent} />
      </div>
    </section>
  );
}
