'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Icon } from '@/components/ui/Icons';
import f from './forms.module.css';
import styles from './SignInForm.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Raisedesk is in early access: member workspaces (sign in) are not open yet.
 * This page explains that honestly instead of showing a login that cannot work.
 */
export default function SignInForm() {
  return (
    <section data-section="sign-in" className={styles.wrap}>
      <motion.aside
        className={styles.art}
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.4, ease }}
      >
        <div className={styles.artImg} aria-hidden="true">
          <Image src="/images/hero-ribbons-dark.webp" alt="" fill priority sizes="50vw" style={{ objectFit: 'cover' }} />
        </div>
        <div className={styles.artCopy}>
          <p className={styles.artQuote}>
            Capital finds its <em>direction.</em>
          </p>
          <p className={styles.artSub}>Your matches, intros and data room, in one place. Opening to early-access members first.</p>
        </div>
      </motion.aside>

      <motion.div
        className={styles.panel}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6, ease }}
      >
        <span className={styles.badge}>Early access</span>
        <h1 className={styles.title}>Workspaces are opening soon</h1>
        <p className={styles.sub}>
          Raisedesk is in early access. Member sign-in opens to early-access founders and investors first. Until then, our
          team runs your matching and introductions by email.
        </p>
        <ul className={styles.steps}>
          <li><Icon name="check" size={18} /> Apply in four short steps</li>
          <li><Icon name="check" size={18} /> Our team reviews your profile personally</li>
          <li><Icon name="check" size={18} /> We email you when your workspace is ready</li>
        </ul>
        <div className={styles.actions}>
          <Link href="/get-matched" className={`btn btn-primary ${f.submit}`}>
            Apply for early access <ArrowRight className="arrow" />
          </Link>
          <Link href="/contact" className={`btn btn-ghost ${f.submit}`}>
            Already applied? Contact us
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
