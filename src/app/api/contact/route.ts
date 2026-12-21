import { consentLines, deliver, fail, isEmail, isName, line, readJson, str, type ConsentIn } from '@/lib/server/forms';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const b = await readJson(req);
  if (!b) return fail(400, 'Invalid request.');
  const name = line(b.name, 80);
  const email = str(b.email, 254);
  const message = str(b.message, 4000);
  const consent = b.consentRecord as ConsentIn | undefined;
  if (!isName(name)) return fail(400, 'Please enter your name using letters only.');
  if (!name || !isEmail(email) || message.length < 10) return fail(400, 'Please fill in your name, a valid email and a message.');
  if (!consent?.purposes?.includes('enquiry') || !consent.ageConfirmed) return fail(400, 'Consent is required to send this message.');

  const topic = line(b.topic, 60);
  return deliver({
    req,
    route: 'contact',
    honeypot: b.hp,
    elapsed: b._t,
    subject: `Raisedesk contact: ${topic || 'New message'} — ${name}`,
    replyTo: email,
    rows: [
      ['Topic', topic],
      ['Name', name],
      ['Email', email],
      ['Company', str(b.company, 160)],
      ['Message', message],
      ...consentLines(req, consent),
    ],
    ack: {
      to: email,
      subject: 'We received your message — Raisedesk',
      lines: [`Hi ${name.split(' ')[0]},`, 'Thanks for writing to Raisedesk. Our team has your message and will reply to this email address.', 'You do not need to send it again.'],
    },
  });
}
