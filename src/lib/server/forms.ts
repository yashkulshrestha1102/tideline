import { NextResponse } from 'next/server';
import { mailConfigured, sendMail } from './mailer';
import { NOTICE_VERSION, grievanceOfficer } from '@/lib/privacy';

/* ---------------- small helpers shared by every form route ---------------- */

/** One plain address only: no commas, quotes, angle brackets or display names. */
export const isEmail = (v: unknown): v is string =>
  typeof v === 'string' &&
  v.length <= 254 &&
  /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,24}$/.test(v);

/** Trim, cap length and remove control characters (incl. CR/LF, so nothing reaches email headers). */
export const str = (v: unknown, max = 2000) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '';

/** Single-line text for names and subjects: no line breaks at all. */
export const line = (v: unknown, max = 120) => str(v, max).replace(/[\r\n\t]+/g, ' ');

/** A person's name: letters (any language), spaces and . ' - only; no links. */
export const isName = (v: string) =>
  v.length >= 1 && v.length <= 80 && /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(v) && !/(https?:|www\.|\.(com|in|net|org|io)\b)/i.test(v);

/** Reject oversized bodies before parsing (forms here are a few KB at most). */
export async function readJson(req: Request, maxBytes = 32_000): Promise<Record<string, unknown> | null> {
  const len = Number(req.headers.get('content-length') ?? '0');
  if (len > maxBytes) return null;
  const text = await req.text().catch(() => '');
  if (!text || text.length > maxBytes) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Browsers send Origin on POST: only accept our own site (and local dev). */
export function badOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (!origin) return false; // some privacy tools strip it; other checks still apply
  try {
    const host = new URL(origin).hostname;
    const self = new URL(req.url).hostname;
    return !(host === self || host === 'localhost' || host === '127.0.0.1' || host.endsWith('.businezexcellence.com') || host.endsWith('.vercel.app'));
  } catch {
    return true;
  }
}

export const list = (v: unknown, max = 20) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, max).map((x) => x.slice(0, 80)) : [];

const esc = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** In-memory rate limits (per server instance). Add a Vercel Firewall rule for a hard limit across instances. */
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

/** Max 3 acknowledgement emails per recipient per hour, so nobody can flood someone else’s inbox via our forms. */
const acks = new Map<string, number[]>();
function ackAllowed(to: string) {
  const key = to.toLowerCase();
  const now = Date.now();
  const recent = (acks.get(key) ?? []).filter((t) => now - t < 60 * 60_000);
  if (recent.length >= 3) return false;
  recent.push(now);
  acks.set(key, recent);
  if (acks.size > 5000) acks.clear();
  return true;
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
  /** ms between the page loading and the form being sent (from the browser) */
  elapsed: unknown;
  subject: string;
  rows: [string, string][];
  replyTo?: string;
  ack?: { to: string; subject: string; lines: string[] };
}) {
  if (typeof opts.honeypot === 'string' && opts.honeypot.trim() !== '') return ok(); // bot: pretend success
  if (badOrigin(opts.req)) return fail(403, 'Forbidden.');
  // Humans take a few seconds to fill a form; scripts posting directly do not.
  if (typeof opts.elapsed !== 'number' || opts.elapsed < 1500) return ok(); // silently drop
  if (rateLimited(opts.req, opts.route)) return fail(429, 'Too many attempts. Please wait a few minutes and try again.');
  if (!mailConfigured) return fail(503, 'MAIL_NOT_CONFIGURED');

  const body = table(opts.rows);
  try {
    await sendMail({
      subject: line(opts.subject, 200),
      text: body.text,
      html: `<h2 style="font-family:Arial,sans-serif">${esc(opts.subject)}</h2>${body.html}`,
      replyTo: opts.replyTo,
    });
  } catch (e) {
    console.error(`[${opts.route}] send failed`, e);
    return fail(502, 'We could not send this right now. Please try again, or email us directly.');
  }

  if (opts.ack && ackAllowed(opts.ack.to)) {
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
