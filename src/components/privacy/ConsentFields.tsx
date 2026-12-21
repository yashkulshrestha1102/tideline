'use client';

import Link from 'next/link';
import { fiduciary, purposes, type Purpose } from '@/lib/privacy';
import s from './privacy.module.css';

export type ConsentState = { purpose: boolean; adult: boolean; insights: boolean };
export const emptyConsent: ConsentState = { purpose: false, adult: false, insights: false };

/** Returns an error message, or '' when the required boxes are ticked. */
export function consentError(c: ConsentState) {
  if (!c.purpose) return 'Please tick the consent box so we can use your details for this purpose.';
  if (!c.adult) return 'Please confirm that you are 18 or older. Raisedesk is only for adults.';
  return '';
}

/**
 * Specific, unbundled consent (DPDP Act s.6, Rule 3):
 * one required box for this form's purpose, one 18+ confirmation (s.9),
 * and an optional, separate box for the newsletter. Nothing is pre-ticked.
 */
export default function ConsentFields({
  purpose,
  value,
  onChange,
  offerInsights = false,
  idPrefix,
}: {
  purpose: Purpose['id'];
  value: ConsentState;
  onChange: (next: ConsentState) => void;
  offerInsights?: boolean;
  idPrefix: string;
}) {
  const p = purposes.find((x) => x.id === purpose)!;
  const set = (k: keyof ConsentState) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...value, [k]: e.target.checked });

  return (
    <fieldset className={s.consent} style={{ margin: 0 }}>
      <legend className={s.consentTitle} style={{ padding: 0, float: 'left', width: '100%' }}>
        Your consent
      </legend>

      <label className={s.check} htmlFor={`${idPrefix}-purpose`}>
        <input id={`${idPrefix}-purpose`} type="checkbox" checked={value.purpose} onChange={set('purpose')} />
        <span>
          I have read the <Link href="/consent-notice" target="_blank">Consent Notice</Link> and I agree that Raisedesk ({fiduciary.name}) may {p.consent}
          <span className={s.req} aria-hidden="true">*</span>
        </span>
      </label>

      <label className={s.check} htmlFor={`${idPrefix}-adult`}>
        <input id={`${idPrefix}-adult`} type="checkbox" checked={value.adult} onChange={set('adult')} />
        <span>
          I confirm that I am 18 years of age or older.
          <span className={s.req} aria-hidden="true">*</span>
        </span>
      </label>

      {offerInsights && (
        <label className={s.check} htmlFor={`${idPrefix}-insights`}>
          <input id={`${idPrefix}-insights`} type="checkbox" checked={value.insights} onChange={set('insights')} />
          <span>Optional: email me Raisedesk’s monthly funding insights. I can unsubscribe at any time.</span>
        </label>
      )}

      <p className={s.consentFoot}>
        You can withdraw consent at any time on the <Link href="/your-rights">Your data rights</Link> page. See our{' '}
        <Link href="/privacy">Privacy policy</Link>. Notice available in 22 Indian languages.
      </p>
    </fieldset>
  );
}
