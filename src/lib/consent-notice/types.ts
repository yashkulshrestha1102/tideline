/** One language version of the Raisedesk Consent Notice (DPDP Act s.5, Rule 3). */
export type NoticeText = {
  title: string;
  intro: string;
  dataHead: string;
  /** Order: matching, contact, newsletter, account, security logs */
  items: [string, string, string, string, string];
  consentHead: string;
  consentText: string;
  withdrawHead: string;
  withdrawText: string;
  rightsHead: string;
  rightsText: string;
  keepHead: string;
  keepText: string;
  grievanceHead: string;
  /** {name}, {email}, {phone} are filled in from lib/privacy.ts */
  grievanceText: string;
  boardHead: string;
  boardText: string;
};

export type NoticeLang = {
  code: string;
  label: string; // shown in the language picker
  english: string;
  dir?: 'rtl';
  text: NoticeText;
};
