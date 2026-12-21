# Retention schedule and monthly clean-up — Raisedesk

## Schedule
| Data | Keep for | Then |
|---|---|---|
| Early-access application emails | While the person is active, max 3 years of inactivity | Email the person 48 hours before erasure (Rule 8), then delete |
| Contact enquiries | 12 months after the enquiry is closed | Delete |
| Newsletter subscriptions | Until unsubscribe | Delete within 7 days of the request |
| Data rights / grievance requests | At least 1 year after closing (Rule 8(3)) | Delete |
| Consent records (form emails) | At least 1 year from the date of consent, or longer while the purpose continues | Delete with the related record |
| Deal support files | Engagement + statutory record-keeping period | Delete or archive as the law requires |

## Gmail set-up (one time)
1. Create labels: `Raisedesk/Applications`, `Raisedesk/Contact`, `Raisedesk/Newsletter`, `Raisedesk/Rights`.
2. Create filters on subject: "Raisedesk early access" → Applications, "Raisedesk contact" → Contact,
   "Raisedesk newsletter" → Newsletter, "Raisedesk data request" → Rights.
3. Only named team members get access to this mailbox (no shared passwords).

## Monthly clean-up (first working day of each month, ~15 minutes)
- [ ] Rights label: every request acknowledged (automatic) and closed within 90 days? Note the outcome in the thread.
- [ ] Newsletter: process unsubscribe replies; delete those subscriber emails.
- [ ] Contact: delete enquiries closed more than 12 months ago (search `label:Raisedesk/Contact older_than:12m`).
- [ ] Withdrawals/erasure requests: delete the person's application and related emails; reply to confirm.
- [ ] Inactive applications older than 3 years: send the 48-hour notice, then delete.
- [ ] Note the date of this clean-up in the log below.

| Date | Done by | Notes |
|---|---|---|
| | | |
