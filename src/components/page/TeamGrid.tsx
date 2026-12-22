'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './TeamGrid.module.css';

export type TeamMember = {
  name: string;
  role: string;
  image?: string;
  credentials?: string;
  bio?: string;
  linkedin?: string;
  articles?: { label: string; href: string };
};

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TeamGrid({ team }: { team: readonly TeamMember[] }) {
  return (
    <section data-section="team" className={`section-pad ${styles.section}`}>
      <div className="inner">
        <SectionHeading eyebrow="The team" title="People behind the *desk.*" align="center" />
        <div className={styles.list}>
          {team.map((m, i) => (
            <motion.article
              key={m.name}
              className={styles.member}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, delay: i * 0.1, ease }}
            >
              <div className={styles.photo}>
                {m.image ? (
                  <Image src={m.image} alt={`${m.name}, ${m.role}`} fill sizes="(max-width: 800px) 70vw, 320px" style={{ objectFit: 'cover' }} />
                ) : (
                  <span aria-hidden="true">{m.name.slice(0, 1)}</span>
                )}
              </div>
              <div className={styles.info}>
                <h3 className={styles.name}>{m.name}</h3>
                <div className={styles.role}>{m.role}</div>
                {m.credentials && <div className={styles.creds}>{m.credentials}</div>}
                {m.bio && <p className={styles.bio}>{m.bio}</p>}
                {m.linkedin && (
                  <a className={styles.link} href={m.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn profile ↗
                  </a>
                )}
                {m.articles && (
                  <a className={styles.link} href={m.articles.href} target="_blank" rel="noopener" style={{ marginLeft: 18 }}>
                    {m.articles.label} ↗
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
