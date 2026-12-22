import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/page/PageHero';
import Timeline from '@/components/page/Timeline';
import Faq from '@/components/sections/Faq';
import CtaBand from '@/components/sections/CtaBand';
import DpdpResources from '@/components/page/DpdpResources';
import { Icon } from '@/components/ui/Icons';
import s from './deal.module.css';

export const metadata: Metadata = {
  title: 'Deal support for founders',
  description:
    'Transaction support, investor discussions, term sheet and shareholders’ agreement review, and investor calls on your behalf — by the corporate law and CS team at Businezexcellence StartX LLP.',
  alternates: { canonical: '/deal-support' },
};

const services = [
  {
    id: 'transaction-support',
    icon: 'handshake',
    title: 'Transaction support',
    lead: 'From signed term sheet to money in the bank, we run the closing so nothing is missed.',
    includes: [
      'Closing checklist and timeline shared with you and the investor',
      'Board and shareholder resolutions, notices and minutes',
      'Changes to the Articles of Association where the SHA requires it',
      'Share allotment (private placement) and the related ROC forms, such as PAS-3 and MGT-14 where applicable',
      'FEMA reporting such as FC-GPR when the investor is foreign',
      'Updating the register of members and the cap table after closing',
    ],
    tool: { label: 'Prepare with the data room checklist', href: '/tools/data-room-checklist' },
  },
  {
    id: 'investor-discussions',
    icon: 'chat',
    title: 'Discussions with investors',
    lead: 'Walk into every investor conversation prepared, with someone on your side of the table.',
    includes: [
      'Preparation before meetings: likely questions, sensitive areas, what to share and when',
      'Joining investor calls and meetings with you',
      'A written note after each call of what was asked and agreed',
      'Follow-up on open items, documents and next steps',
      'Coordinating several investors in the same round so timelines stay aligned',
    ],
    tool: { label: 'Check fit with the investor fit score', href: '/tools/investor-fit' },
  },
  {
    id: 'sha-review',
    icon: 'doc',
    title: 'Term sheet & shareholders’ agreement review',
    lead: 'Understand every clause before you sign, in plain language, with clear suggestions on what to push back on.',
    includes: [
      'Clause-by-clause review of the term sheet, SHA and SSA',
      'Valuation, option pool and how they affect your real ownership',
      'Liquidation preference, anti-dilution, pre-emption and conversion terms',
      'Board composition, reserved matters and information rights',
      'Founder vesting, lock-in, non-compete, drag-along and tag-along',
      'A marked-up draft and a summary of risks and negotiation points',
    ],
    tool: { label: 'Model the round with the dilution calculator', href: '/tools/dilution-calculator' },
  },
  {
    id: 'calls-on-your-behalf',
    icon: 'phone',
    title: 'Calls on your behalf',
    lead: 'Hand us the coordination calls so you can keep building, and get a short update after each one.',
    includes: [
      'Due diligence calls with the investor’s lawyers and auditors',
      'Document requests and follow-ups during diligence',
      'Coordination with your CA, bankers and the investor’s team on closing mechanics',
      'Only within the written authority you give us; every decision on terms stays with you',
      'A written summary after every call',
    ],
    tool: { label: 'Read: what investors look for', href: '/insights/what-investors-look-for-first-meeting' },
  },
];

const steps = [
  { icon: 'chat', tag: 'Step 1', title: 'Free first call', text: 'Tell us about your round, the investors and where you need help. No charge for the first conversation.', href: '/contact?topic=Deal%20support' },
  { icon: 'doc', tag: 'Step 2', title: 'Engagement letter', text: 'We send a written scope, timeline and fee. Work starts only after you agree to it.' },
  { icon: 'handshake', tag: 'Step 3', title: 'We do the work', text: 'Investor calls, agreement review and closing documents, with a written update after every step.' },
  { icon: 'rocket', tag: 'Step 4', title: 'Close and file', text: 'Allotment, ROC and FEMA filings, and an updated cap table. Your round is done properly.' },
];

const faqs = [
  { q: 'Do I need to use Raisedesk matching to get deal support?', a: 'No. Founders who found their investors elsewhere can engage us for deal support only.' },
  { q: 'How are fees decided?', a: 'Every engagement is quoted in writing before work starts, based on the scope: for example a single SHA review, or full support from term sheet to closing.' },
  { q: 'Can you negotiate valuation for me?', a: 'We explain what each term means for you, model the effect on ownership, suggest positions and can join the discussions. The final decision on every term, including valuation, is always yours.' },
  { q: 'Do you give investment advice?', a: 'No. Deal support is legal and company secretarial support for your transaction. We are not an investment adviser and do not advise investors on whether to invest.' },
  { q: 'Who will work on my round?', a: 'The corporate law and company secretarial team at Businezexcellence StartX LLP, led by Shilpi Kulshrestha (Company Secretary, LLB).' },
];

export default function DealSupportPage() {
  return (
    <main>
      <PageHero
        crumb="Deal support"
        eyebrow="Businezexcellence makes founders’ life easy"
        title="We handle the *deal work.*"
        text="Transaction support, investor discussions, term sheet and SHA review, and investor calls on your behalf — from the corporate law and company secretarial team behind Raisedesk."
        primary={{ label: 'Book a free first call', href: '/contact?topic=Deal%20support' }}
        secondary={{ label: 'Meet the team', href: '/about' }}
      />

      <section className={s.section}>
        <div className={s.inner}>
          {services.map((sv, i) => (
            <article key={sv.id} id={sv.id} className={s.service}>
              <div className={s.side}>
                <span className={s.num}>0{i + 1}</span>
                <span className={s.icon}><Icon name={sv.icon} size={26} /></span>
              </div>
              <div>
                <h2>{sv.title}</h2>
                <p className={s.lead}>{sv.lead}</p>
                <h3>What’s included</h3>
                <ul>
                  {sv.includes.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <div className={s.links}>
                  <Link href="/contact?topic=Deal%20support" className="btn btn-primary">Ask about this</Link>
                  <Link href={sv.tool.href} className="btn btn-ghost">{sv.tool.label}</Link>
                </div>
              </div>
            </article>
          ))}
          <p className={s.note}>
            Deal support is provided by Businezexcellence StartX LLP under a separate written engagement that sets out the scope and fees. It is legal and
            company secretarial support, not investment advice. See our <Link href="/terms">Terms of use</Link>.
          </p>
        </div>
      </section>

      <Timeline id="process" eyebrow="How it works" title="Four steps to a *clean* *close.*" text="Clear scope, written updates, and you decide every term." steps={steps} />
      <DpdpResources set="deals" />
      <Faq items={faqs} title="Deal support *questions.*" />
      <CtaBand />
    </main>
  );
}
