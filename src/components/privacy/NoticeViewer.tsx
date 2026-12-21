'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { noticeLanguages } from '@/lib/consent-notice';
import { readConsent } from '@/lib/consent';
import { NOTICE_EFFECTIVE, NOTICE_VERSION, grievanceOfficer as g } from '@/lib/privacy';
import s from './notice.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Scripts many devices lack a font for: load a Noto font only when that language is chosen. */
const extraFonts: Record<string, string> = {
  sat: 'Noto+Sans+Ol+Chiki',
  mni: 'Noto+Sans+Meetei+Mayek',
};

export default function NoticeViewer() {
  const [code, setCode] = useState('en');
  const lang = useMemo(() => noticeLanguages.find((l) => l.code === code) ?? noticeLanguages[0], [code]);
  const t = lang.text;

  // Open the notice in the visitor's language when ?lang=xx is in the address.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && noticeLanguages.some((l) => l.code === q)) setCode(q);
  }, []);

  useEffect(() => {
    const family = extraFonts[code];
    // Fetch from Google Fonts only if the visitor allowed Google Fonts in Privacy choices.
    if (!family || !readConsent()?.choices.fonts || document.getElementById(`font-${code}`)) return;
    const link = document.createElement('link');
    link.id = `font-${code}`;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${family}&display=swap`;
    document.head.appendChild(link);
  }, [code]);

  const pick = (c: string) => {
    setCode(c);
    const url = new URL(window.location.href);
    if (c === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', c);
    window.history.replaceState(null, '', url);
  };

  const fill = (x: string) => x.replace('{name}', g.name).replace('{email}', g.email).replace('{phone}', g.phone);

  const blocks: [string, string][] = [
    [t.consentHead, t.consentText],
    [t.withdrawHead, t.withdrawText],
    [t.rightsHead, t.rightsText],
    [t.keepHead, t.keepText],
    [t.grievanceHead, fill(t.grievanceText)],
    [t.boardHead, t.boardText],
  ];

  const fontFamily = extraFonts[code] ? `'${extraFonts[code].replace(/\+/g, ' ')}', var(--f-sans)` : undefined;

  return (
    <section data-section="consent-notice" className={`section-pad ${s.section}`}>
      <div className={s.inner}>
        <div className={s.picker}>
          <label htmlFor="notice-lang" className={s.pickerLabel}>
            Read this notice in <span>({noticeLanguages.length - 1} Indian languages + English)</span>
          </label>
          <select id="notice-lang" className={s.select} value={code} onChange={(e) => pick(e.target.value)}>
            {noticeLanguages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
                {l.code !== 'en' ? ` — ${l.english}` : ''}
              </option>
            ))}
          </select>
          <div className={s.chips} role="list">
            {noticeLanguages.map((l) => (
              <button
                key={l.code}
                type="button"
                role="listitem"
                lang={l.code}
                className={`${s.chip} ${l.code === code ? s.chipOn : ''}`}
                aria-pressed={l.code === code}
                onClick={() => pick(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={code}
            lang={code}
            dir={lang.dir ?? 'ltr'}
            className={s.notice}
            style={fontFamily ? { fontFamily } : undefined}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease }}
          >
            <p className={s.meta} dir="ltr" lang="en">
              Raisedesk · Businezexcellence StartX LLP · Version {NOTICE_VERSION} · Effective {NOTICE_EFFECTIVE}
              {code !== 'en' && ` · ${lang.english}`}
            </p>
            <h2 className={s.title}>{t.title}</h2>
            <p className={s.intro}>{t.intro}</p>

            <h3 className={s.h3}>{t.dataHead}</h3>
            <ul className={s.items}>
              {t.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>

            <div className={s.blocks}>
              {blocks.map(([h, b]) => (
                <div key={h} className={s.block}>
                  <h3 className={s.h3}>{h}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </AnimatePresence>

        <div className={s.after}>
          <Link href="/your-rights" className="btn btn-primary">Withdraw consent or make a request</Link>
          <Link href="/privacy" className="btn btn-ghost">Full privacy policy (English)</Link>
        </div>
        <p className={s.small}>
          If a translation and the English version differ, please contact the Grievance Officer and we will explain. The
          full Privacy policy has the complete, itemised details of every purpose.
        </p>
      </div>
    </section>
  );
}
