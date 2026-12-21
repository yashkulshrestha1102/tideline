# Personal data breach response plan — Raisedesk

A personal data breach is any unauthorised processing, accidental disclosure, access, change, loss or
destruction of personal data (DPDP Act s.2(u)). Examples for Raisedesk: the form mailbox is accessed by
someone else, form emails are forwarded to the wrong person, the website or Vercel/GitHub account is
compromised, SMTP password leaks.

## Team
| Role | Person | Contact |
|---|---|---|
| Lead (decides and notifies) | Shilpi Kulshrestha, Grievance Officer | +91 88001 38008 |
| Technical response | Website developer | (add phone) |
| Back-up | (add name) | |

## Hour 0–4: contain
1. Write down the time you became aware, who found it and what was seen.
2. Stop the leak: change the Google Workspace password, revoke the SMTP App Password, sign out all
   sessions (Google account → Security → Your devices), rotate Vercel/GitHub passwords and tokens.
3. If the website is involved: in Vercel, roll back to the last good deployment; remove `SMTP_*`
   variables until the cause is fixed.
4. Keep evidence: do not delete emails or logs; take screenshots.

## Hour 4–24: assess
- Which data, about how many people, which categories (see RECORD_OF_PROCESSING.md)?
- Is the data still exposed? Could it cause harm (fraud, embarrassment, financial loss)?
- Root cause and fix.

## Notify
**Affected people — without delay (Rule 7(1))**, in plain language, by email, stating:
what happened and when; what data was affected; likely consequences; what we have done;
what they can do to protect themselves; contact of the Grievance Officer.

**Data Protection Board of India — without delay, with an initial intimation; and within 72 hours of
becoming aware, a detailed report (Rule 7(2))** covering: facts and circumstances, cause, likely impact,
mitigation taken, findings about who caused it, remedial measures, and the notices sent to affected people.
Use the Board's official channel (dpbi.gov.in). Check the current form and timelines in the Rules
before filing.

## Afterwards
- Fix the root cause; update SECURITY_CHECKLIST.md.
- Record the incident in the log below (even if it turned out not to be a breach).
- Review this plan with the team within 30 days.

| Date | What happened | People affected | Notified (users / Board) | Fix |
|---|---|---|---|---|
| | | | | |
