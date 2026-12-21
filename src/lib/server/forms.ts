import { NextResponse } from 'next/server';
import { mailConfigured, sendMail } from './mailer';
import { NOTICE_VERSION, grievanceOfficer } from '@/lib/privacy';

/* ---------------- small helpers shared by every form route ---------------- */

export const isEmail = (v: unknown): v is string =>
  typeof v === 'string' && v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const str = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export const list = (v: unknown, max = 20) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, max).map((x) => x.slice(0, 80)) : [];

const esc = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Very small in-memory rate limit: 5 submissions per 10 minutes per IP and route. */
const hits = new Map<string, number[]>();
export function rateLimited(req: Request, route: string) {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  const key = `${route}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

export type ConsentIn = { noticeVersion?: string; purposes?: string[]; givenAt?: string; page?: string; ageConfirmed?: boolean };

/** Server-side record of consent (DPDP Act s.6(10)), stamped with server time and IP. */
export function consentLines(req: Request, c: ConsentIn | undefined): [string, string][] {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  return [
    ['Consent: purposes', list(c?.purposes).join(', ') || '(none)'],
    ['Consent: notice version', str(c?.noticeVersion, 20) || NOTICE_VERSION],
    ['Consent: 18+ confirmed', c?.ageConfirmed ? 'yes' : 'no'],
    ['Consent: given at (browser)', str(c?.givenAt, 40)],
    ['Consent: received at (server)', new Date().toISOString()],
    ['Consent: page', str(c?.page, 80)],
    ['Consent: IP address', ip],
  ];
}

function table(rows: [string, string][]) {
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#555;vertical-align:top;border-bottom:1px solid #eee"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join('')}</table>`;
  return { text, html };
}

export function ok(extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: true, ...extra });
}
export function fail(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status });
}

/**
 * Validates the basics, then emails the team (reply-to = visitor) and sends the visitor
 * a short acknowledgement. Returns the JSON response for the route.
 */
export async function deliver(opts: {
  req: Request;
  route: string;
  honeypot: unknown;
  subject: string;
  rows: [string, string][];
  replyTo?: string;
  ack?: { to: string; subject: string; lines: string[] };
}) {
  if (typeof opts.honeypot === 'string' && opts.honeypot.trim() !== '') return ok(); // bot: pretend success
  if (rateLimited(opts.req, opts.route)) return fail(429, 'Too many attempts. Please wait a few minutes and try again.');
  if (!mailConfigured) return fail(503, 'MAIL_NOT_CONFIGURED');

  const body = table(opts.rows);
  try {
    await sendMail({
      subject: opts.subject,
      text: body.text,
      html: `<h2 style="font-family:Arial,sans-serif">${esc(opts.subject)}</h2>${body.html}`,
      replyTo: opts.replyTo,
    });
  } catch (e) {
    console.error(`[${opts.route}] send failed`, e);
    return fail(502, 'We could not send this right now. Please try again, or email us directly.');
  }

  if (opts.ack) {
    const sign = [
      '',
      '— Raisedesk, a product of Businezexcellence StartX LLP',
      `Questions about your data? ${grievanceOfficer.name}, Grievance Officer: ${grievanceOfficer.email}`,
      'Your data rights: https://raisedesk.businezexcellence.com/your-rights',
    ];
    const lines = [...opts.ack.lines, ...sign];
    try {
      await sendMail({
        to: opts.ack.to,
        subject: opts.ack.subject,
        text: lines.join('\n'),
        html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222">${lines
          .map((l) => (l ? `<p style="margin:0 0 10px">${esc(l)}</p>` : '<br>'))
          .join('')}</div>`,
      });
    } catch (e) {
      // The team still has the submission; an acknowledgement failure should not fail the form.
      console.error(`[${opts.route}] acknowledgement failed`, e);
    }
  }
  return ok();
}
