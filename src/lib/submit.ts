'use client';

import { grievanceOfficer } from '@/lib/privacy';

export type SubmitResult = { ok: true } | { ok: false; error: string };

/** Posts a form to one of our /api routes and turns every failure into a friendly message. */
export async function submitForm(path: string, body: Record<string, unknown>): Promise<SubmitResult> {
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // _t: ms since the page loaded. People take seconds to fill a form; bots posting directly do not.
      body: JSON.stringify({ ...body, _t: Math.round(performance.now()) }),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (res.ok && data.ok) return { ok: true };
    if (data.error === 'MAIL_NOT_CONFIGURED')
      return { ok: false, error: `Our form is being set up. Please email us at ${grievanceOfficer.email} for now.` };
    return { ok: false, error: data.error || 'Something went wrong. Please try again.' };
  } catch {
    return { ok: false, error: `We could not reach the server. Check your connection, or email us at ${grievanceOfficer.email}.` };
  }
}
