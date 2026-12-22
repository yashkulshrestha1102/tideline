'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { brand, footerGroups } from '@/lib/site';
import { ArrowRight, Icon } from '@/components/ui/Icons';
import Logo from '@/components/ui/Logo';
import { makeConsentRecord } from '@/lib/privacy';
import { submitForm } from '@/lib/submit';
import Honeypot from '@/components/forms/Honeypot';
import { PrivacyChoicesButton } from '@/components/privacy/ConsentBanner';
import styles from './Footer.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Footer() {
  const lenis = useLenis();
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const [agree, setAgree] = useState(false);
  const [newsError, setNewsError] = useState('');
  const [sending, setSending] = useState(false);
  const [hp, setHp] = useState('');
  const letters = brand.name.toUpperCase().split('');

  return (
    <footer data-section="footer" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo} aria-label={`${brand.name} home`}>
              <Logo light id="rd-foot" />
            </Link>
            <p className={styles.tagline}>
              AI-guided fundraising for founders and investors who would rather build than chase. A product of {brand.company}.
            </p>

            <form
              className={styles.news}
              onSubmit={async (e) => {
                e.preventDefault();
                if (sending) return;
                if (!/^\S+@\S+\.\S+$/.test(email)) return setNewsError('Please enter a valid email address.');
                if (!agree) return setNewsError('Please tick the box to give your consent.');
                setNewsError('');
                // Proof of consent (DPDP Act s.6(10)) — send with the subscription.
                const consentRecord = makeConsentRecord(['insights'], 'footer');
                setSending(true);
                const res = await submitForm('/api/newsletter', { email, consentRecord, hp });
                setSending(false);
                if (!res.ok) return setNewsError(res.error);
                setJoined(true);
              }}
            >
              <label htmlFor="footer-email" className={styles.newsLabel}>
                Monthly funding insights, in your inbox
              </label>
              {joined ? (
                <p className={styles.thanks}>Thank you — check your inbox for a confirmation.</p>
              ) : (
                <div className={styles.newsRow}>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button type="submit" aria-label="Subscribe">
                    <ArrowRight />
                  </button>
                </div>
              )}
              {!joined && (
                <label className={styles.newsConsent}>
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                  <span>
                    I am 18+ and agree to receive this monthly email as described in the{' '}
                    <Link href="/consent-notice">Consent Notice</Link>. I can unsubscribe at any time.
                  </span>
                </label>
              )}
              <Honeypot value={hp} onChange={setHp} />
              {newsError && <p className={styles.newsError} role="alert">{newsError}</p>}
            </form>
          </div>

          <div className={styles.cols}>
            {footerGroups.map((g, gi) => (
              <motion.div
                key={g.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.9, delay: gi * 0.08, ease }}
              >
                <div className={styles.colTitle}>{g.label}</div>
                <ul>
                  {g.items.map((it) => (
                    <li key={it.label}>
                      {it.href.startsWith('http') ? (
                        <a href={it.href} className={styles.link} target="_blank" rel="noopener">
                          {it.label} ↗
                        </a>
                      ) : (
                        <Link href={it.href} className={styles.link}>
                          {it.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* giant wordmark, letters rise one by one */}
        <motion.div
          className={styles.giant}
          aria-hidden="true"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        >
          {letters.map((l, i) => (
            <span key={i} className={styles.giantMask}>
              <motion.span
                className={styles.giantLetter}
                variants={{
                  hidden: { y: '100%' },
                  show: { y: '0%', transition: { duration: 1.1, ease } },
                }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </motion.div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} {brand.name} — a product of {brand.company}. All rights reserved.</span>
          <div className={styles.social}>
            <a href="https://www.linkedin.com/company/businezexcellence-com/" target="_blank" rel="noreferrer" aria-label="Businezexcellence on LinkedIn">
              <Icon name="linkedin" size={18} />
            </a>
            <a href="https://www.youtube.com/@businezexcellence" target="_blank" rel="noreferrer" aria-label="Businezexcellence on YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/businezexcellence/" target="_blank" rel="noreferrer" aria-label="Businezexcellence on Instagram">
              <Icon name="instagram" size={18} />
            </a>
          </div>
          <PrivacyChoicesButton className={styles.choices} />
          <button type="button" className={styles.toTop} onClick={() => lenis?.scrollTo(0, { duration: 1.6 })}>
            Back to top <Icon name="arrowUp" size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
