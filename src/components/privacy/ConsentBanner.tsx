'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  OPEN_CONSENT_EVENT,
  applyFonts,
  readConsent,
  saveConsent,
  type Choices,
  type StoredConsent,
} from '@/lib/consent';
import s from './banner.module.css';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const T = {
  en: {
    title: 'Your privacy choices',
    body: 'Raisedesk uses only what it needs to run. With your permission we also load our typefaces from Google Fonts, which shares your IP address and browser details with Google LLC (USA). We use no advertising or analytics trackers.',
    necessary: 'Strictly necessary',
    necessaryText: 'Hosting, security logs and remembering this choice on your device. Always on.',
    always: 'Always on',
    fonts: 'Fonts from Google',
    fontsText: 'Loads our brand typefaces from Google Fonts. If you say no, the site uses your device’s own fonts.',
    accept: 'Accept all',
    reject: 'Reject optional',
    choose: 'Choose',
    save: 'Save my choices',
    foot: 'Change or withdraw any time with “Privacy choices” at the bottom of every page.',
    notice: 'Consent Notice (22 languages)',
    policy: 'Privacy policy',
    saved: 'Saved',
    receipt: 'Your consent receipt',
    on: 'On',
    off: 'Off',
  },
  hi: {
    title: 'आपकी गोपनीयता के विकल्प',
    body: 'Raisedesk केवल वही उपयोग करता है जो साइट चलाने के लिए ज़रूरी है। आपकी अनुमति से हम Google Fonts से अपने फ़ॉन्ट भी लोड करते हैं, जिससे आपका IP पता और ब्राउज़र विवरण Google LLC (USA) के साथ साझा होता है। हम कोई विज्ञापन या एनालिटिक्स ट्रैकर उपयोग नहीं करते।',
    necessary: 'अत्यंत आवश्यक',
    necessaryText: 'होस्टिंग, सुरक्षा लॉग और आपके डिवाइस पर इस विकल्प को याद रखना। हमेशा चालू।',
    always: 'हमेशा चालू',
    fonts: 'Google से फ़ॉन्ट',
    fontsText: 'Google Fonts से हमारे ब्रांड फ़ॉन्ट लोड करता है। मना करने पर साइट आपके डिवाइस के अपने फ़ॉन्ट उपयोग करेगी।',
    accept: 'सभी स्वीकार करें',
    reject: 'वैकल्पिक अस्वीकार करें',
    choose: 'चुनें',
    save: 'मेरे विकल्प सहेजें',
    foot: 'हर पेज के नीचे “Privacy choices” से कभी भी बदलें या सहमति वापस लें।',
    notice: 'सहमति सूचना (22 भाषाएँ)',
    policy: 'गोपनीयता नीति',
    saved: 'सहेजा गया',
    receipt: 'आपकी सहमति रसीद',
    on: 'चालू',
    off: 'बंद',
  },
} as const;

type Lang = keyof typeof T;

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [choices, setChoices] = useState<Choices>({ fonts: false });
  const [last, setLast] = useState<StoredConsent | null>(null);
  const t = T[lang];

  useEffect(() => {
    const stored = readConsent();
    if (stored) {
      setLast(stored);
      setChoices(stored.choices);
      applyFonts(stored.choices.fonts);
    } else {
      if (navigator.language?.toLowerCase().startsWith('hi')) setLang('hi');
      setOpen(true);
    }
    const reopen = () => {
      const c = readConsent();
      if (c) {
        setChoices(c.choices);
        setLast(c);
      }
      setDetail(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  const decide = (c: Choices) => {
    const rec = saveConsent(c, lang);
    applyFonts(c.fonts);
    setChoices(c);
    setLast(rec);
    setOpen(false);
    setDetail(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={s.wrap}
          role="dialog"
          aria-modal="false"
          aria-labelledby="rd-consent-title"
          lang={lang}
          data-cursor-compact
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease }}
        >
          <div className={s.top}>
            <h2 id="rd-consent-title" className={s.title}>{t.title}</h2>
            <div className={s.langs} role="group" aria-label="Language">
              {(['en', 'hi'] as Lang[]).map((l) => (
                <button key={l} type="button" aria-pressed={lang === l} className={lang === l ? s.langOn : ''} onClick={() => setLang(l)}>
                  {l === 'en' ? 'EN' : 'हिं'}
                </button>
              ))}
            </div>
          </div>

          <p className={s.body}>{t.body}</p>

          {detail && (
            <div className={s.purposes}>
              <div className={s.purpose}>
                <div>
                  <b>{t.necessary}</b>
                  <p>{t.necessaryText}</p>
                </div>
                <span className={s.always}>{t.always}</span>
              </div>
              <label className={s.purpose}>
                <div>
                  <b>{t.fonts}</b>
                  <p>{t.fontsText}</p>
                </div>
                <span className={s.switchWrap}>
                  <input
                    type="checkbox"
                    role="switch"
                    className={s.switch}
                    checked={choices.fonts}
                    onChange={(e) => setChoices({ fonts: e.target.checked })}
                    aria-label={t.fonts}
                  />
                  <small>{choices.fonts ? t.on : t.off}</small>
                </span>
              </label>
            </div>
          )}

          <div className={s.actions}>
            {/* Reject is as prominent as Accept: no nudging. */}
            <button type="button" className={s.btn} onClick={() => decide({ fonts: false })}>{t.reject}</button>
            <button type="button" className={s.btn} onClick={() => decide({ fonts: true })}>{t.accept}</button>
            {detail ? (
              <button type="button" className={`${s.btn} ${s.btnSolid}`} onClick={() => decide(choices)}>{t.save}</button>
            ) : (
              <button type="button" className={`${s.btn} ${s.btnText}`} onClick={() => setDetail(true)}>{t.choose}</button>
            )}
          </div>

          <p className={s.foot}>
            {t.foot} <Link href={`/consent-notice${lang === 'hi' ? '?lang=hi' : ''}`}>{t.notice}</Link> ·{' '}
            <Link href="/privacy">{t.policy}</Link>
            {last && (
              <span className={s.receiptLine}>
                {t.receipt}: <code>{last.id}</code>
              </span>
            )}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Footer button that reopens the panel (withdraw or change consent). */
export function PrivacyChoicesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      Privacy choices
    </button>
  );
}
