'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Icon } from '@/components/ui/Icons';
import ConsentFields, { consentError, emptyConsent } from '@/components/privacy/ConsentFields';
import { makeConsentRecord } from '@/lib/privacy';
import { submitForm } from '@/lib/submit';
import Honeypot from './Honeypot';
import f from './forms.module.css';
import styles from './ContactForm.module.css';

type Channel = { icon: string; label: string; value: string; href: string };
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ContactForm({ channels, topics }: { channels: readonly Channel[]; topics: readonly string[] }) {
  const [topic, setTopic] = useState(topics[0]);

  // /contact?topic=Deal%20support pre-selects that topic.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('topic');
    if (q && topics.includes(q)) setTopic(q);
  }, [topics]);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(emptyConsent);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [hp, setHp] = useState('');

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) errs.message = 'Please write at least 10 characters.';
    const cErr = consentError(consent);
    if (cErr) errs.consent = cErr;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus('sending');
    // Proof of consent (DPDP Act s.6(10)) — store it together with the enquiry.
    const consentRecord = makeConsentRecord(['enquiry'], '/contact');
    const res = await submitForm('/api/contact', { ...form, topic, consentRecord, hp });
    if (!res.ok) {
      setErrors({ form: res.error });
      setStatus('idle');
      return;
    }
    setStatus('sent');
  };

  return (
    <section data-section="contact-form" className={`section-pad ${styles.section}`}>
      <div className={`inner ${styles.grid}`}>
        <div className={styles.channels}>
          {channels.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
              className={styles.channel}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.12, ease }}
            >
              <span className={styles.channelIcon}>
                <Icon name={c.icon} size={22} />
              </span>
              <span>
                <small>{c.label}</small>
                <b>{c.value}</b>
              </span>
            </motion.a>
          ))}
        </div>

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease }}
        >
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="sent"
                className={styles.sent}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease }}
              >
                <motion.span
                  className={styles.tick}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }}
                >
                  <Icon name="check" size={34} stroke={2.4} />
                </motion.span>
                <h3>Message sent</h3>
                <p>Thanks, {form.name.split(' ')[0]}. We have emailed a confirmation to {form.email} and will reply there.</p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -20 }} className={styles.form}>
                <div className={f.field}>
                  <span className={f.label}>What can we help with?</span>
                  <div className={f.chips}>
                    {topics.map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`${f.chip} ${topic === t ? f.chipOn : ''}`}
                        aria-pressed={topic === t}
                        onClick={() => setTopic(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={f.row2}>
                  <label className={f.field}>
                    <span className={f.label}>Full name</span>
                    <input className={f.input} value={form.name} onChange={set('name')} autoComplete="name" />
                    {errors.name && <span className={f.error}>{errors.name}</span>}
                  </label>
                  <label className={f.field}>
                    <span className={f.label}>Work email</span>
                    <input className={f.input} type="email" value={form.email} onChange={set('email')} autoComplete="email" />
                    {errors.email && <span className={f.error}>{errors.email}</span>}
                  </label>
                </div>

                <label className={f.field}>
                  <span className={f.label}>Company (optional)</span>
                  <input className={f.input} value={form.company} onChange={set('company')} autoComplete="organization" />
                </label>

                <label className={f.field}>
                  <span className={f.label}>Message</span>
                  <textarea className={f.textarea} value={form.message} onChange={set('message')} />
                  {errors.message && <span className={f.error}>{errors.message}</span>}
                </label>

                <ConsentFields purpose="enquiry" value={consent} onChange={setConsent} idPrefix="contact" />
                {errors.consent && <span className={f.error} role="alert">{errors.consent}</span>}

                <Honeypot value={hp} onChange={setHp} />
                {errors.form && <span className={f.error} role="alert">{errors.form}</span>}
                <button type="submit" className={`btn btn-primary ${f.submit}`} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowRight className="arrow" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
