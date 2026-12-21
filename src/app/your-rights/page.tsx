import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/page/PageHero';
import { Icon, type IconName } from '@/components/ui/Icons';
import { GrievanceCard } from '@/components/privacy/PrivacyBlocks';
import RightsRequestForm from '@/components/privacy/RightsRequestForm';
import { board, grievanceOfficer as g, rights, type RightId } from '@/lib/privacy';
import s from '@/components/privacy/rights.module.css';

export const metadata: Metadata = {
  title: 'Your data rights',
  description:
    'Access, correct or delete your personal data, withdraw consent, nominate someone or raise a grievance with Raisedesk under the DPDP Act, 2023.',
  alternates: { canonical: '/your-rights' },
};

const icons: Record<RightId, IconName> = {
  access: 'eye',
  correction: 'doc',
  erasure: 'shield',
  withdraw: 'filter',
  nominate: 'users',
  grievance: 'chat',
};

export default function YourRightsPage() {
  return (
    <main>
      <PageHero
        crumb="Your data rights"
        eyebrow="DPDP Act, 2023"
        title="Your data, *your call.*"
        text="See what we hold, fix it, delete it, withdraw consent or raise a grievance. Free, and as easy as giving consent was."
        primary={{ label: 'Make a request', href: '#request' }}
        secondary={{ label: 'Contact the Grievance Officer', href: '#grievance' }}
        compact
      />

      <section data-section="rights" className={`section-pad ${s.section}`}>
        <div className={s.inner}>
          <div className="eyebrow">Your rights</div>
          <div className={s.grid}>
            {rights.map((r) => (
              <div key={r.id} className={s.card}>
                <span className={s.cardIcon}>
                  <Icon name={icons[r.id]} size={22} />
                </span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <span className={s.law}>{r.law}</span>
              </div>
            ))}
          </div>

          <div className={s.split}>
            <div className={s.copy}>
              <div className="eyebrow">Make a request</div>
              <h2>Tell us what you need.</h2>
              <p>
                Choose a request, add the email you used with Raisedesk, and we will take it from there. There is no fee.
              </p>
              <ol className={s.steps}>
                <li><span><b>We acknowledge</b> your request {g.acknowledge}, with your reference number.</span></li>
                <li><span><b>We verify</b> that the request really comes from you, so your data never reaches someone else.</span></li>
                <li><span><b>We act</b> {g.resolve}, and tell you what we did.</span></li>
                <li><span><b>Still unhappy?</b> You can take it to the {board.name}.</span></li>
              </ol>
            </div>
            <RightsRequestForm />
          </div>

          <div className={s.split} id="grievance" style={{ scrollMarginTop: 'calc(var(--nav-h) + 20px)' }}>
            <div className={s.copy}>
              <div className="eyebrow">Grievance redressal</div>
              <h2>Talk to a real person.</h2>
              <p>
                Our Grievance Officer handles every question and complaint about how Raisedesk, a product of
                Businezexcellence StartX LLP, processes personal data. Write with the subject “Data privacy grievance”.
              </p>
            </div>
            <GrievanceCard />
          </div>

          <div className={s.board} id="board">
            <div>
              <h3>Complaint to the {board.name}</h3>
              <p>
                If we do not resolve your grievance, or you are not satisfied with our answer, you can complain to the
                Board after using our grievance process (Section 13(3), DPDP Act).
              </p>
            </div>
            <a className="btn btn-ghost" href={board.url} target="_blank" rel="noreferrer">
              Visit dpbi.gov.in
            </a>
          </div>

          <p className={s.small} style={{ marginTop: 40 }}>
            Read the full <Link href="/privacy" style={{ color: 'var(--mint)' }}>Privacy policy</Link> and the{' '}
            <Link href="/consent-notice" style={{ color: 'var(--mint)' }}>Consent Notice</Link> (22 Indian languages).
          </p>
        </div>
      </section>
    </main>
  );
}
