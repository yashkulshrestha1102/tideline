import { consentLines, deliver, fail, isEmail, list, str, type ConsentIn } from '@/lib/server/forms';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return fail(400, 'Invalid request.');
  const role = b.role === 'investor' ? 'investor' : b.role === 'founder' ? 'founder' : '';
  const name = str(b.name, 120);
  const email = str(b.email, 254);
  const company = str(b.company, 160);
  const consent = b.consentRecord as ConsentIn | undefined;
  if (!role || !name || !isEmail(email) || !company) return fail(400, 'Please complete every step of the form.');
  if (!consent?.purposes?.includes('matching') || !consent.ageConfirmed) return fail(400, 'Consent is required to create your matching profile.');

  const isFounder = role === 'founder';
  return deliver({
    req,
    route: 'match',
    honeypot: b.hp,
    subject: `Raisedesk early access: ${isFounder ? 'Founder' : 'Investor'} — ${company} (${name})`,
    replyTo: email,
    rows: [
      ['Role', isFounder ? 'Founder' : 'Investor'],
      [isFounder ? 'Company' : 'Fund', company],
      ['Website', str(b.website, 200)],
      [isFounder ? 'Stage' : 'Stages', str(b.stage, 60)],
      ['Sectors', list(b.sectors).join(', ')],
      [isFounder ? 'Round size' : 'Ticket size', str(b.ticket, 60)],
      ['Regions', list(b.regions).join(', ')],
      ['Name', name],
      ['Email', email],
      ['Newsletter', consent.purposes.includes('insights') ? 'Yes, opted in' : 'No'],
      ...consentLines(req, consent),
    ],
    ack: {
      to: email,
      subject: 'Your Raisedesk early-access application',
      lines: [
        `Hi ${name.split(' ')[0]},`,
        `Thank you for applying to Raisedesk early access as ${isFounder ? 'a founder' : 'an investor'} (${company}).`,
        `Our team reviews every profile personally. We will email you here with your first ${isFounder ? 'investor' : 'startup'} shortlist and the reasons behind each match, and we will never share your details with anyone without your approval.`,
        'To correct or delete your details, or withdraw consent, reply to this email or use the link below.',
      ],
    },
  });
}
