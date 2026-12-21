'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Icon } from '@/components/ui/Icons';
import { grievanceOfficer as g, rights, type RightId } from '@/lib/privacy';
import { submitForm } from '@/lib/submit';
import Honeypot from '@/components/forms/Honeypot';
import f from '@/components/forms/forms.module.css';
import s from './rights.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Data Principal request form (DPDP Act s.11–14, s.6(4), Rule 14).
 * Sends the request to /api/rights (emailed to the Grievance Officer with an automatic
 * acknowledgement). If that fails, it opens a ready-made email instead.
 */
export default function RightsRequestForm() {
  const [type, setType] = useState<RightId>('access');
  const [form, setForm] = useState({ name: '', email: '', details: '', nominee: '', nomineeEmail: '', relation: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<{ ref: string; href: string; mode: 'api' | 'mail' } | null>(null);
  const [sending, setSending] = useState(false);
  const [hp, setHp] = useState('');

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((x) => ({ ...x, [k]: e.target.value }));

  // Cards above the form pre-select a request type.
  useEffect(() => {
    const onPick = (e: Event) => {
      setType((e as CustomEvent<RightId>).detail);
      setSent(null);
    };
    window.addEventListener('rd-pick-right', onPick);
    return () => window.removeEventListener('rd-pick-right', onPick);
  }, []);

  const right = rights.find((r) => r.id === type)!;

  const send = async (e: React.FormEvent) => {
    if (sending) return;
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter the email you used with Raisedesk.';
    if (type === 'nominate' && (!form.nominee.trim() || !/^\S+@\S+\.\S+$/.test(form.nomineeEmail)))
      errs.nominee = 'Please add your nominee’s name and email.';
    if (['correction', 'grievance'].includes(type) && form.details.trim().length < 10)
      errs.details = 'Please tell us what to correct or what went wrong (at least 10 characters).';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const ref = `RD-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const lines = [
      `Reference: ${ref}`,
      `Request type: ${right.title} (${right.law}, DPDP Act 2023)`,
      `Name: ${form.name}`,
      `Email used with Raisedesk: ${form.email}`,
      type === 'nominate' ? `Nominee: ${form.nominee} <${form.nomineeEmail}>${form.relation ? `, ${form.relation}` : ''}` : '',
      '',
      'Details:',
      form.details || '(none)',
      '',
      `Submitted: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`,
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '');
    const subject = `[${ref}] Raisedesk data request: ${right.title}`;
    const href = `mailto:${g.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    setSending(true);
    const res = await submitForm('/api/rights', { type, ...form, ref, hp });
    setSending(false);
    if (res.ok) {
      setSent({ ref, href, mode: 'api' });
      return;
    }
    // Backend not available: fall back to a ready-made email so the request is never lost.
    window.location.href = href;
    setSent({ ref, href, mode: 'mail' });
  };

  return (
    <div className={s.formCard} id="request">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="sent" className={s.sent} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            <span className={s.tick}><Icon name="check" size={30} stroke={2.4} /></span>
            {sent.mode === 'api' ? (
              <>
                <h3>Request received</h3>
                <p>
                  Your request has reached our Grievance Officer. Your reference number is <b>{sent.ref}</b>, and a
                  confirmation is on its way to your email.
                </p>
              </>
            ) : (
              <>
                <h3>Your email is ready to send</h3>
                <p>
                  Your email app should have opened with the request filled in. Press <b>Send</b> there to submit it. Your
                  reference number is <b>{sent.ref}</b>.
                </p>
                <p>
                  Email app did not open? <a href={sent.href}>Try again</a>, or write to{' '}
                  <a href={`mailto:${g.email}`}>{g.email}</a> and quote your reference.
                </p>
              </>
            )}
            <p className={s.small}>We acknowledge requests {g.acknowledge} and may ask you to confirm your identity before acting.</p>
            <button type="button" className="btn btn-ghost" onClick={() => setSent(null)}>Make another request</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={send} noValidate className={s.form} exit={{ opacity: 0, y: -16 }}>
            <div className={f.field}>
              <span className={f.label}>What would you like to do?</span>
              <div className={f.chips}>
                {rights.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    aria-pressed={type === r.id}
                    className={`${f.chip} ${type === r.id ? f.chipOn : ''}`}
                    onClick={() => setType(r.id)}
                  >
                    {r.title}
                  </button>
                ))}
              </div>
              <p className={s.hint}>{right.text} <span>({right.law})</span></p>
            </div>

            <div className={f.row2}>
              <label className={f.field}>
                <span className={f.label}>Full name</span>
                <input className={f.input} value={form.name} onChange={set('name')} autoComplete="name" />
                {errors.name && <span className={f.error}>{errors.name}</span>}
              </label>
              <label className={f.field}>
                <span className={f.label}>Email you used with Raisedesk</span>
                <input className={f.input} type="email" value={form.email} onChange={set('email')} autoComplete="email" />
                {errors.email && <span className={f.error}>{errors.email}</span>}
              </label>
            </div>

            {type === 'nominate' && (
              <div className={f.row2}>
                <label className={f.field}>
                  <span className={f.label}>Nominee’s full name</span>
                  <input className={f.input} value={form.nominee} onChange={set('nominee')} />
                </label>
                <label className={f.field}>
                  <span className={f.label}>Nominee’s email</span>
                  <input className={f.input} type="email" value={form.nomineeEmail} onChange={set('nomineeEmail')} />
                </label>
                <label className={f.field}>
                  <span className={f.label}>Relationship (optional)</span>
                  <input className={f.input} value={form.relation} onChange={set('relation')} />
                </label>
                {errors.nominee && <span className={f.error}>{errors.nominee}</span>}
              </div>
            )}

            <label className={f.field}>
              <span className={f.label}>
                {type === 'correction' ? 'What should we correct?' : type === 'grievance' ? 'What went wrong?' : 'Anything else we should know? (optional)'}
              </span>
              <textarea className={f.textarea} value={form.details} onChange={set('details')} />
              {errors.details && <span className={f.error}>{errors.details}</span>}
            </label>

            <p className={s.small}>
              We use these details only to handle this request and keep a record of it as the law requires.
              We will reply to the email above.
            </p>

            <Honeypot value={hp} onChange={setHp} />
            <button type="submit" className={`btn btn-primary ${f.submit}`} disabled={sending}>
              {sending ? 'Sending…' : 'Send my request'} <ArrowRight className="arrow" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
