import { dpdp, dpdpSection } from '@/lib/dpdpa';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/page/PageHero';
import { GrievanceCard } from '@/components/privacy/PrivacyBlocks';
import RightsRequestForm from '@/components/privacy/RightsRequestForm';
import RightsCards from '@/components/privacy/RightsCards';
import { board, grievanceOfficer as g } from '@/lib/privacy';
import s from '@/components/privacy/rights.module.css';

export const metadata: Metadata = {
  title: 'Your data rights',
  description:
    'Access, correct or delete your personal data, withdraw consent, nominate someone or raise a grievance with Raisedesk under the DPDP Act, 2023.',
  alternates: { canonical: '/your-rights' },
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
          <RightsCards />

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
            <Link href="/consent-notice" style={{ color: 'var(--mint)' }}>Consent Notice</Link> (22 Indian languages). New to the DPDP Act?
            Read <a href={dpdp.dataPrincipalRights} style={{ color: 'var(--mint)' }}>your rights as a Data Principal</a> on our
            DPDPA compliance hub, or go straight to the law: <a href={dpdpSection(11)} style={{ color: 'var(--mint)' }}>Section 11 (access)</a>,{' '}
            <a href={dpdpSection(12)} style={{ color: 'var(--mint)' }}>Section 12 (correction and erasure)</a>,{' '}
            <a href={dpdpSection(13)} style={{ color: 'var(--mint)' }}>Section 13 (grievance redressal)</a> and{' '}
            <a href={dpdpSection(14)} style={{ color: 'var(--mint)' }}>Section 14 (nomination)</a>. Our guide to{' '}
            <a href={dpdp.grievance} style={{ color: 'var(--mint)' }}>grievance redressal under the DPDP Act</a> explains what happens after you complain.
          </p>
        </div>
      </section>
    </main>
  );
}
