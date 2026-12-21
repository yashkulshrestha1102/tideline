import { deliver, fail, isEmail, isName, line, readJson, str } from '@/lib/server/forms';
import { grievanceOfficer, rights } from '@/lib/privacy';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const b = await readJson(req);
  if (!b) return fail(400, 'Invalid request.');
  const right = rights.find((r) => r.id === b.type);
  const name = line(b.name, 80);
  const email = str(b.email, 254);
  const ref = line(b.ref, 40);
  if (!/^RD-\d{8}-[A-Z0-9]{3,8}$/.test(ref)) return fail(400, 'Invalid reference.');
  if (!right || !name || !isEmail(email) || !ref) return fail(400, 'Please choose a request type and add your name and email.');

  const nominee = line(b.nominee, 80);
  const nomineeEmail = str(b.nomineeEmail, 254);
  if (nominee && (!isName(nominee) || !isEmail(nomineeEmail))) return fail(400, 'Please give your nominee’s name and a valid email.');
  return deliver({
    req,
    route: 'rights',
    honeypot: b.hp,
    elapsed: b._t,
    subject: `[${ref}] Raisedesk data request: ${right.title} — ${name}`,
    replyTo: email,
    rows: [
      ['Reference', ref],
      ['Request', `${right.title} (${right.law}, DPDP Act 2023)`],
      ['Name', name],
      ['Email used with Raisedesk', email],
      ...(nominee ? ([['Nominee', `${nominee} <${nomineeEmail}>${line(b.relation, 60) ? `, ${line(b.relation, 60)}` : ''}`]] as [string, string][]) : []),
      ['Details', str(b.details, 4000) || '(none)'],
      ['Received (server time)', new Date().toISOString()],
      ['Respond by', `Acknowledged automatically. Resolve ${grievanceOfficer.resolve}.`],
    ],
    ack: {
      to: email,
      subject: `[${ref}] We received your data request — Raisedesk`,
      lines: [
        `Hi ${name.split(' ')[0]},`,
        `We have received your request: ${right.title}. Your reference number is ${ref}.`,
        `Our Grievance Officer, ${grievanceOfficer.name}, will handle it ${grievanceOfficer.resolve}. We may ask you to confirm your identity before acting, so that your data never reaches someone else.`,
        'If you are not satisfied with our response, you can complain to the Data Protection Board of India (dpbi.gov.in).',
      ],
    },
  });
}
