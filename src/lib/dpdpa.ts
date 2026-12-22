/**
 * Links to our sister site, the Legal Galaxy DPDPA compliance hub
 * (dpdpa.businezexcellence.com, also by Businezexcellence StartX LLP).
 * Every path here is taken from that site's sitemap.xml (checked 22 Dec 2026).
 * Keep all links to it in this file so a URL change is fixed in one place.
 */

export const DPDPA_SITE = 'https://dpdpa.businezexcellence.com';
const u = (path = '') => `${DPDPA_SITE}${path}`;

export const dpdpSection = (n: number) => u(`/dpdpa-act/section-${n}`);
export const dpdpRule = (n: number) => u(`/dpdp-rules/rule-${n}`);

export const dpdp = {
  hub: u('/'),
  provisions: u('/provisions'),
  rules: u('/dpdp-rules'),
  rights: u('/rights'),
  dataPrincipalRights: u('/data-principal-rights'),
  obligations: u('/obligations'),
  penalties: u('/penalties'),
  board: u('/board'),
  lawfulProcessing: u('/lawful-processing'),
  crossBorder: u('/cross-border'),
  grievance: u('/grievance-redressal'),
  glossary: u('/glossary'),
  compareGdpr: u('/compare/dpdpa-vs-gdpr'),
  scorecard: u('/scorecard'),
  generator: u('/generator'),
  course: u('/certificate-course'),
  insights: u('/insight'),
  resources: u('/resources'),
  completeGuide: u('/resources/guides/dpdpa-2023-complete-guide'),
  dpiaGuide: u('/resources/guides/dpia-guide'),
  author: u('/authors/shilpi-kulshrestha'),
  startups: u('/insight/dpdp-compliance-startups-smes'),
  complianceGuide: u('/insight/dpdp-compliance-guide'),
  saasRole: u('/insight/saas-data-fiduciary-or-processor'),
  dpa: u('/insight/data-processing-agreement-dpdp'),
  grievanceOfficer: u('/insight/grievance-officer-dpo-india'),
  consentPlatform: u('/insight/consent-management-platform-dpdp'),
  consentManagers: u('/insight/consent-managers-india'),
  marketingConsent: u('/insight/marketing-consent-dpdp-act'),
  cookieConsent: u('/insight/cookie-consent-dpdp-act'),
  employeeData: u('/insight/employee-data-dpdp-act'),
  ropa: u('/insight/ropa-under-dpdp-act'),
  boardPortal: u('/insight/data-protection-board-portal-launch-2026'),
  directorLiability: u('/insight/dpdp-act-director-liability'),
  breach: u('/insight/data-breach-response-dpdp'),
  crossBorderGuide: u('/insight/cross-border-data-transfer'),
  rightsGuide: u('/insight/data-subject-rights-guide'),
  aiData: u('/insight/ai-and-data-protection'),
  clickWrap: u('/insight/click-wrap-agreements-consent'),
} as const;

export type DpdpLink = { label: string; href: string; note: string };

/** Curated sets for the DPDP resources block, by audience. */
export const dpdpSets: Record<'founders' | 'investors' | 'deals' | 'tools' | 'insights' | 'home', { title: string; text: string; links: DpdpLink[] }> = {
  home: {
    title: 'Investors now check data protection in diligence',
    text: 'If your startup handles customer or user data, India’s DPDP Act applies to you. Our sister site explains what to put in place before a round, in plain language.',
    links: [
      { label: 'DPDP compliance for startups and SMEs', href: dpdp.startups, note: 'What applies to an early-stage company' },
      { label: 'Free DPDP readiness scorecard', href: dpdp.scorecard, note: 'Get a score and next steps' },
      { label: 'Privacy policy and notice generator', href: dpdp.generator, note: 'Draft your core DPDP documents' },
      { label: 'Penalties under the DPDP Act', href: dpdp.penalties, note: 'What non-compliance can cost' },
    ],
  },
  founders: {
    title: 'Get your data protection house in order before the round',
    text: 'Investors’ lawyers now ask for your privacy policy, consent records and grievance officer details. These free guides from our DPDPA compliance hub help you prepare.',
    links: [
      { label: 'DPDP compliance for startups and SMEs', href: dpdp.startups, note: 'Start here' },
      { label: 'Is your SaaS a Data Fiduciary or a Processor?', href: dpdp.saasRole, note: 'Decides which duties you carry' },
      { label: 'Consent under the DPDP Act', href: dpdpSection(6), note: 'Section 6, explained' },
      { label: 'Record of processing activities (ROPA)', href: dpdp.ropa, note: 'The document diligence teams ask for' },
      { label: 'DPDP readiness scorecard', href: dpdp.scorecard, note: 'Free self-assessment' },
      { label: 'Free DPDP Act course with certificate', href: dpdp.course, note: 'For you and your team' },
    ],
  },
  investors: {
    title: 'Data protection risk in your portfolio',
    text: 'Penalties under the DPDP Act can reach ₹250 crore per breach, and boards can be asked what they did to prevent one. Background reading for diligence and board seats.',
    links: [
      { label: 'Director liability under the DPDP Act', href: dpdp.directorLiability, note: 'What nominee directors should know' },
      { label: 'Penalties under the DPDP Act', href: dpdp.penalties, note: 'The schedule of fines' },
      { label: 'Obligations of Data Fiduciaries', href: dpdp.obligations, note: 'What every portfolio company must do' },
      { label: 'Data breach response under the DPDP Rules', href: dpdp.breach, note: 'The 72-hour reporting playbook' },
      { label: 'Cross-border data transfers', href: dpdp.crossBorderGuide, note: 'For companies with offshore vendors' },
      { label: 'DPDP Act vs GDPR', href: dpdp.compareGdpr, note: 'For funds with European LPs' },
    ],
  },
  deals: {
    title: 'DPDP checks we cover in deal diligence',
    text: 'Data protection is now a standard part of legal diligence in Indian rounds. Our team also runs the Legal Galaxy DPDPA compliance hub, where you can read up on what investors will ask.',
    links: [
      { label: 'Data processing agreements under the DPDP Act', href: dpdp.dpa, note: 'Vendor contracts investors review' },
      { label: 'Grievance officer and DPO in India', href: dpdp.grievanceOfficer, note: 'Who you must appoint' },
      { label: 'Employee data under the DPDP Act', href: dpdp.employeeData, note: 'HR records and consent' },
      { label: 'Director liability under the DPDP Act', href: dpdp.directorLiability, note: 'Why boards and investors care' },
      { label: 'DPIA guide', href: dpdp.dpiaGuide, note: 'Impact assessments for high-risk processing' },
      { label: 'DPDP Rules, 2025', href: dpdp.rules, note: 'All rules and their timelines' },
    ],
  },
  tools: {
    title: 'Free DPDP tools from our sister site',
    text: 'Raising soon? Data protection is part of every data room now. These free tools from the Legal Galaxy DPDPA compliance hub sit well alongside the checklists above.',
    links: [
      { label: 'DPDP readiness scorecard', href: dpdp.scorecard, note: 'Score your startup in minutes' },
      { label: 'DPDP document generator', href: dpdp.generator, note: 'Privacy policy, notices and more' },
      { label: 'Free DPDP Act certificate course', href: dpdp.course, note: '20 modules' },
      { label: 'DPDP glossary', href: dpdp.glossary, note: 'Key terms in plain words' },
    ],
  },
  insights: {
    title: 'More guides on India’s data protection law',
    text: 'Our sister site, the Legal Galaxy DPDPA compliance hub, publishes in-depth guides on the DPDP Act and Rules, written by the same corporate law team.',
    links: [
      { label: 'The complete DPDP Act, 2023 guide', href: dpdp.completeGuide, note: 'Every chapter explained' },
      { label: 'Cookie consent under the DPDP Act', href: dpdp.cookieConsent, note: 'What your website banner needs' },
      { label: 'Marketing consent under the DPDP Act', href: dpdp.marketingConsent, note: 'Emails, SMS and WhatsApp' },
      { label: 'AI and data protection', href: dpdp.aiData, note: 'Training data and automated decisions' },
      { label: 'Consent managers in India', href: dpdp.consentManagers, note: 'How the new framework works' },
      { label: 'All DPDP insights', href: dpdp.insights, note: 'Latest articles' },
    ],
  },
};
