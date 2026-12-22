/**
 * Visitor consent for optional website features (DPDP Act s.6).
 * Stored only in the visitor's own browser. Nothing optional loads before a "yes".
 */

export const CONSENT_KEY = 'rd-consent';
export const CONSENT_VERSION = '1';
export const CONSENT_EVENT = 'rd-consent-change';
export const OPEN_CONSENT_EVENT = 'rd-open-consent';

export type Choices = { fonts: boolean };

export type StoredConsent = {
  id: string; // random receipt id the visitor can quote to us
  version: string;
  choices: Choices;
  at: string; // ISO time
  lang: string;
};

export const FONTS_URL =
  'https://fonts.googleapis.com/css2' +
  '?family=DM+Serif+Display:ital@0;1' +
  '&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500' +
  '&family=DM+Sans:wght@400;500;600;700' +
  '&display=swap';

export function readConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as StoredConsent;
    return c.version === CONSENT_VERSION ? c : null;
  } catch {
    return null;
  }
}

export function saveConsent(choices: Choices, lang: string): StoredConsent {
  const record: StoredConsent = {
    id: `RC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    version: CONSENT_VERSION,
    choices,
    at: new Date().toISOString(),
    lang,
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch {
    /* storage blocked: the choice still applies for this visit */
  }
  // TODO: when a backend exists, also POST `record` so the consent log is kept server-side (s.6(10)).
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: record }));
  return record;
}

/** Load or remove the Google Fonts stylesheet to match the visitor's choice. */
export function applyFonts(allowed: boolean) {
  const id = 'rd-google-fonts';
  const existing = document.getElementById(id);
  if (allowed && !existing) {
    const pre = document.createElement('link');
    pre.rel = 'preconnect';
    pre.href = 'https://fonts.gstatic.com';
    pre.crossOrigin = 'anonymous';
    pre.id = `${id}-pre`;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    link.id = id;
    document.head.append(pre, link);
  } else if (!allowed && existing) {
    existing.remove();
    document.getElementById(`${id}-pre`)?.remove();
  }
}

/**
 * Runs in <head> before the page paints, so returning visitors who said yes
 * get the brand fonts without a flash. Does nothing without a stored "yes".
 */
export const consentBootScript = `(function(){try{var c=JSON.parse(localStorage.getItem('${CONSENT_KEY}')||'null');if(c&&c.version==='${CONSENT_VERSION}'&&c.choices&&c.choices.fonts){var p=document.createElement('link');p.rel='preconnect';p.href='https://fonts.gstatic.com';p.crossOrigin='anonymous';p.id='rd-google-fonts-pre';var l=document.createElement('link');l.rel='stylesheet';l.href='${FONTS_URL}';l.id='rd-google-fonts';document.head.appendChild(p);document.head.appendChild(l);}}catch(e){}})();`;
