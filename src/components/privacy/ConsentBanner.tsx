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
    title: 'We value your privacy',
    body1: 'We use only ',
    bodyStrong1: 'strictly necessary storage',
    body2: ' to make this website work. With your permission, we also load our typefaces from ',
    bodyStrong2: 'Google Fonts',
    body3: ', which shares your IP address and browser details with Google LLC (USA). This stays ',
    bodyStrong3: 'off',
    body4: ' unless you choose “Accept All”. We use no advertising or analytics trackers. Read our ',
    policy: 'Privacy Policy',
    and: ' and ',
    notice: 'Consent Notice',
    manage: 'Manage Preferences',
    reject: 'Reject Non-Essential',
    accept: 'Accept All',
    prefsTitle: 'Privacy Preferences',
    necessary: 'Strictly Necessary',
    necessaryText: 'Hosting, security logs and remembering your choice on this device. These cannot be turned off.',
    always: 'Always On',
    fonts: 'Fonts from Google',
    fontsText: 'Loads our brand typefaces from Google Fonts (Google LLC, USA). Optional. If off, the site uses your device’s own fonts.',
    save: 'Save Preferences',
    settings: 'Privacy settings',
    receipt: 'Consent receipt',
  },
  hi: {
    title: 'हम आपकी गोपनीयता का सम्मान करते हैं',
    body1: 'इस वेबसाइट को चलाने के लिए हम केवल ',
    bodyStrong1: 'अत्यंत आवश्यक स्टोरेज',
    body2: ' का उपयोग करते हैं। आपकी अनुमति से हम ',
    bodyStrong2: 'Google Fonts',
    body3: ' से अपने फ़ॉन्ट भी लोड करते हैं, जिससे आपका IP पता और ब्राउज़र विवरण Google LLC (USA) के साथ साझा होता है। जब तक आप “सभी स्वीकार करें” नहीं चुनते, यह ',
    bodyStrong3: 'बंद',
    body4: ' रहता है। हम कोई विज्ञापन या एनालिटिक्स ट्रैकर उपयोग नहीं करते। पढ़ें: ',
    policy: 'गोपनीयता नीति',
    and: ' और ',
    notice: 'सहमति सूचना',
    manage: 'प्राथमिकताएँ चुनें',
    reject: 'वैकल्पिक अस्वीकार करें',
    accept: 'सभी स्वीकार करें',
    prefsTitle: 'गोपनीयता प्राथमिकताएँ',
    necessary: 'अत्यंत आवश्यक',
    necessaryText: 'होस्टिंग, सुरक्षा लॉग और इस डिवाइस पर आपका विकल्प याद रखना। इन्हें बंद नहीं किया जा सकता।',
    always: 'हमेशा चालू',
    fonts: 'Google से फ़ॉन्ट',
    fontsText: 'Google Fonts (Google LLC, USA) से हमारे ब्रांड फ़ॉन्ट लोड करता है। वैकल्पिक। बंद होने पर साइट आपके डिवाइस के फ़ॉन्ट उपयोग करेगी।',
    save: 'प्राथमिकताएँ सहेजें',
    settings: 'गोपनीयता सेटिंग्स',
    receipt: 'सहमति रसीद',
  },
} as const;

type Lang = keyof typeof T;

/* Small inline icons (no icon library needed) */
const IconShield = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
const IconSliders = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="10" cy="17" r="2" />
  </svg>
);
const IconX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
const IconCheck = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12.2 2.4 2.4 4.6-4.8" />
  </svg>
);
const IconChevron = ({ up }: { up: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" style={{ transform: up ? 'rotate(180deg)' : undefined, transition: 'transform .3s' }}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const IconType = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M4 7V5h16v2M9 19h6M12 5v14" />
  </svg>
);

export default function ConsentBanner() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState(false);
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
    setReady(true);
    const reopen = () => {
      const c = readConsent();
      if (c) {
        setChoices(c.choices);
        setLast(c);
      }
      setPrefs(true);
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
    setPrefs(false);
  };

  if (!ready) return null;

  return (
    <>
      {/* Always-available button once the banner is closed (change or withdraw consent any time). */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="settings"
            type="button"
            className={s.floating}
            onClick={() => {
              setPrefs(true);
              setOpen(true);
            }}
            aria-label={t.settings}
            title={t.settings}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.4, ease }}
          >
            <IconShield />
            <span>{t.settings}</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            key="banner"
            role="dialog"
            aria-modal="false"
            aria-labelledby="rd-consent-title"
            aria-describedby="rd-consent-desc"
            className={s.bar}
            lang={lang}
            data-cursor-compact
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.55, ease }}
          >
            <div className={s.inner}>
              <div className={s.main}>
                <div className={s.text}>
                  <span className={s.shield}><IconShield /></span>
                  <div>
                    <div className={s.titleRow}>
                      <h2 id="rd-consent-title" className={s.title}>{t.title}</h2>
                      <div className={s.langs} role="group" aria-label="Language">
                        {(['en', 'hi'] as Lang[]).map((l) => (
                          <button key={l} type="button" aria-pressed={lang === l} className={lang === l ? s.langOn : ''} onClick={() => setLang(l)}>
                            {l === 'en' ? 'EN' : 'हिं'}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p id="rd-consent-desc" className={s.body}>
                      {t.body1}<strong>{t.bodyStrong1}</strong>{t.body2}<strong>{t.bodyStrong2}</strong>{t.body3}
                      <strong>{t.bodyStrong3}</strong>{t.body4}
                      <Link href="/privacy">{t.policy}</Link>{t.and}
                      <Link href={`/consent-notice${lang === 'hi' ? '?lang=hi' : ''}`}>{t.notice}</Link>.
                    </p>
                  </div>
                </div>

                <div className={s.buttons}>
                  <button type="button" className={s.btn} onClick={() => setPrefs((p) => !p)} aria-expanded={prefs}>
                    <IconSliders /> {t.manage} <IconChevron up={prefs} />
                  </button>
                  {/* Reject is as easy and as visible as Accept. */}
                  <button type="button" className={s.btn} onClick={() => decide({ fonts: false })}>
                    <IconX /> {t.reject}
                  </button>
                  <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={() => decide({ fonts: true })}>
                    <IconCheck /> {t.accept}
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {prefs && (
                  <motion.div
                    key="prefs"
                    className={s.prefs}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    <h3 className={s.prefsTitle}>{t.prefsTitle}</h3>
                    <div className={s.cards}>
                      <div className={s.card}>
                        <span className={`${s.cardIcon} ${s.green}`}><IconShield /></span>
                        <div className={s.cardText}>
                          <b>{t.necessary}</b>
                          <p>{t.necessaryText}</p>
                        </div>
                        <span className={s.always}>{t.always}</span>
                      </div>
                      <label className={s.card}>
                        <span className={s.cardIcon}><IconType /></span>
                        <div className={s.cardText}>
                          <b>{t.fonts}</b>
                          <p>{t.fontsText}</p>
                        </div>
                        <input
                          type="checkbox"
                          role="switch"
                          className={s.switch}
                          checked={choices.fonts}
                          onChange={(e) => setChoices({ fonts: e.target.checked })}
                          aria-label={t.fonts}
                        />
                      </label>
                    </div>
                    <div className={s.saveRow}>
                      {last && (
                        <span className={s.receipt}>
                          {t.receipt}: <code>{last.id}</code>
                        </span>
                      )}
                      <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={() => decide(choices)}>
                        <IconCheck /> {t.save}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

/** Footer link that reopens the banner (change or withdraw consent). */
export function PrivacyChoicesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      Privacy choices
    </button>
  );
}
