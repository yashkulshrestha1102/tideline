# Security checklist — Raisedesk

## Accounts (check every 6 months)
- [ ] Google Workspace: 2-Step Verification on for every account that can read form emails.
- [ ] The SMTP App Password is used only in Vercel; rotate it every 6 months and when anyone leaves.
- [ ] Vercel: 2FA on; only needed team members; Deployment Protection on for preview deployments.
- [ ] GitHub: 2FA on; repository access limited; Dependabot alerts enabled.
- [ ] Namecheap (DNS): 2FA on; DNS records reviewed (no unused CNAMEs pointing to deleted services).
- [ ] Vendor terms: Google Workspace Data Processing Addendum accepted (Admin console → Account →
      Legal and compliance); Vercel DPA accepted.

## Website (built in)
- Next.js pinned to a patched version (15.5.31, December 2026 security release). Re-check
  nextjs.org/blog for security releases monthly and upgrade promptly.
- Security headers: Content-Security-Policy, HSTS, X-Frame-Options DENY, nosniff,
  Referrer-Policy, Permissions-Policy, Cross-Origin-Opener-Policy (next.config.mjs).
- Forms (/api/*): strict input validation, single-address email check, name check (no links),
  32 KB body limit, same-site Origin check, honeypot field, timing check, per-IP rate limit,
  max 3 acknowledgement emails per recipient per hour, HTML-escaped emails, no secrets in the browser.
- No database, no user accounts, no file uploads: the attack surface is small.
- Structured data (JSON-LD) escaped against script injection.

## Recommended extra protection (Vercel dashboard)
- Firewall → Add rule: path starts with `/api/`, rate limit 10 requests / 60 s per IP → deny.
  (The built-in limit is per server instance; this one applies everywhere.)
- Turn on Attack Challenge Mode during any spam attack.

## Monthly
- [ ] `npm audit` and `npm outdated` — update anything with a security fix.
- [ ] Check form mailbox for spam patterns.
- [ ] Run a free header check at securityheaders.com and Mozilla Observatory.
