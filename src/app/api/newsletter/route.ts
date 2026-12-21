import { consentLines, deliver, fail, isEmail, str, type ConsentIn } from '@/lib/server/forms';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return fail(400, 'Invalid request.');
  const email = str(b.email, 254);
  const consent = b.consentRecord as ConsentIn | undefined;
  if (!isEmail(email)) return fail(400, 'Please enter a valid email address.');
  if (!consent?.purposes?.includes('insights') || !consent.ageConfirmed) return fail(400, 'Consent is required to subscribe.');

  return deliver({
    req,
    route: 'newsletter',
    honeypot: b.hp,
    subject: `Raisedesk newsletter: new subscriber — ${email}`,
    replyTo: email,
    rows: [['Email', email], ...consentLines(req, consent)],
    ack: {
      to: email,
      subject: 'You are subscribed to Raisedesk insights',
      lines: [
        'Hi,',
        'You are now subscribed to the monthly Raisedesk funding insights email.',
        'To unsubscribe at any time, reply to this email with “unsubscribe”, or use the Your data rights page.',
      ],
    },
  });
}
