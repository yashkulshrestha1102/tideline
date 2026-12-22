/**
 * Visitor consent for optional website features (DPDP Act s.6).
 * Stored only in the visitor's own browser. Nothing optional loads before a "yes".
 */

export const CONSENT_KEY = 'rd-consent';
export const CONSENT_VERSION = '2'; // v2: fonts are self-hosted, nothing optional is loaded
export const CONSENT_EVENT = 'rd-consent-change';
export const OPEN_CONSENT_EVENT = 'rd-open-consent';

/** Optional features the visitor can switch on. None today: add a key here before adding any optional tracker. */
export type Choices = Record<string, boolean>;

export type StoredConsent = {
  id: string; // random receipt id the visitor can quote to us
  version: string;
  choices: Choices;
  at: string; // ISO time
  lang: string;
};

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
