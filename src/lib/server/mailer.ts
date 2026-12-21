import nodemailer from 'nodemailer';

/**
 * Sends form submissions through the company's Google Workspace mailbox (Gmail SMTP).
 * Set these in Vercel → Project → Settings → Environment Variables:
 *   SMTP_USER  the Google Workspace address that sends, e.g. office@businezexcellence.com
 *   SMTP_PASS  a 16-character Google "App password" for that address (not the normal password)
 *   MAIL_TO    where submissions arrive (optional, defaults to SMTP_USER); comma-separate for several
 */
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASS;

export const mailConfigured = Boolean(user && pass);

const transporter = mailConfigured
  ? nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user, pass },
    })
  : null;

export type Mail = { to?: string; subject: string; text: string; html: string; replyTo?: string };

export async function sendMail(m: Mail) {
  if (!transporter || !user) throw new Error('MAIL_NOT_CONFIGURED');
  await transporter.sendMail({
    from: { name: 'Raisedesk', address: user },
    to: m.to ?? process.env.MAIL_TO ?? user,
    replyTo: m.replyTo,
    subject: m.subject,
    text: m.text,
    html: m.html,
  });
}
