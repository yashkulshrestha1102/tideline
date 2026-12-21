'use client';

import { useMemo, useState } from 'react';
import f from '@/components/forms/forms.module.css';
import s from './tools.module.css';

const lines = (t: string) => t.split('\n').map((l) => l.trim()).filter(Boolean);

export default function InvestorUpdate() {
  const now = new Date();
  const [v, setV] = useState({
    company: 'Acme Labs',
    month: now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
    founder: 'Your name',
    tldr: 'Best month yet on revenue; hiring our first sales lead.',
    metrics: 'MRR: ₹8.4 L (+12% MoM)\nPaying customers: 46 (+6)\nNet burn: ₹9.5 L\nRunway: 14 months',
    highlights: 'Signed our largest customer to date\nLaunched the reporting module',
    lowlights: 'Enterprise pilot slipped to next month',
    asks: 'Intros to CFOs at mid-size NBFCs\nReferrals for a senior backend engineer',
  });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  const [copied, setCopied] = useState(false);

  const text = useMemo(() => {
    const sec = (title: string, body: string) => (lines(body).length ? `\n${title}\n${lines(body).map((l) => `• ${l}`).join('\n')}\n` : '');
    return `Subject: ${v.company} — investor update, ${v.month}

Hi all,

TL;DR: ${v.tldr}
${sec('KEY METRICS', v.metrics)}${sec('HIGHLIGHTS', v.highlights)}${sec('CHALLENGES', v.lowlights)}${sec('HOW YOU CAN HELP', v.asks)}
Thank you for your support. Happy to talk through any of this.

${v.founder}
${v.company}`;
  }, [v]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  const mail = `mailto:?subject=${encodeURIComponent(text.split('\n')[0].replace('Subject: ', ''))}&body=${encodeURIComponent(text.split('\n').slice(2).join('\n'))}`;

  return (
    <div className={s.panel}>
      <div className={s.card}>
        <h2>Your update</h2>
        <div className={s.fields}>
          <div className={s.row}>
            <label className={f.field}><span className={f.label}>Company</span><input className={f.input} value={v.company} onChange={set('company')} /></label>
            <label className={f.field}><span className={f.label}>Month</span><input className={f.input} value={v.month} onChange={set('month')} /></label>
          </div>
          <label className={f.field}><span className={f.label}>Your name</span><input className={f.input} value={v.founder} onChange={set('founder')} /></label>
          <label className={f.field}><span className={f.label}>TL;DR (one line)</span><input className={f.input} value={v.tldr} onChange={set('tldr')} /></label>
          <label className={f.field}><span className={f.label}>Key metrics (one per line)</span><textarea className={f.textarea} value={v.metrics} onChange={set('metrics')} /></label>
          <label className={f.field}><span className={f.label}>Highlights</span><textarea className={f.textarea} value={v.highlights} onChange={set('highlights')} /></label>
          <label className={f.field}><span className={f.label}>Challenges (investors trust honesty)</span><textarea className={f.textarea} value={v.lowlights} onChange={set('lowlights')} /></label>
          <label className={f.field}><span className={f.label}>Specific asks</span><textarea className={f.textarea} value={v.asks} onChange={set('asks')} /></label>
        </div>
      </div>
      <div className={s.card}>
        <h2>Ready to send</h2>
        <textarea className={s.output} value={text} readOnly aria-label="Generated investor update" />
        <div className={s.actions}>
          <button type="button" className={`${s.smallBtn} ${s.primaryBtn}`} onClick={copy}>{copied ? 'Copied ✓' : 'Copy text'}</button>
          <a className={s.smallBtn} href={mail} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>Open in email app</a>
        </div>
        <p className={s.verdict}>Send it on the same day every month, even when the news is mixed. Consistency is what builds investor trust.</p>
      </div>
    </div>
  );
}
