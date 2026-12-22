import { DPDPA_SITE, dpdpSets } from '@/lib/dpdpa';
import s from './DpdpResources.module.css';

type SetName = keyof typeof dpdpSets;

/**
 * "From our DPDPA compliance hub" block: contextual links to our sister site,
 * dpdpa.businezexcellence.com (Legal Galaxy, Businezexcellence StartX LLP).
 */
export default function DpdpResources({ set, id = 'dpdp-resources' }: { set: SetName; id?: string }) {
  const d = dpdpSets[set];
  return (
    <section id={id} className={s.section} aria-labelledby={`${id}-title`}>
      <div className={s.inner}>
        <div className={s.head}>
          <span className="eyebrow">From our DPDPA compliance hub</span>
          <h2 id={`${id}-title`} className={s.title}>{d.title}</h2>
          <p className={s.text}>{d.text}</p>
          <a className={s.hub} href={DPDPA_SITE} target="_blank" rel="noopener">
            Visit Legal Galaxy, the DPDPA compliance hub ↗
          </a>
        </div>
        <ul className={s.grid}>
          {d.links.map((l) => (
            <li key={l.href} className={s.card}>
              <a href={l.href} target="_blank" rel="noopener" className="stretch">
                <span className={s.label}>{l.label}</span>
              </a>
              <span className={s.note}>{l.note}</span>
              <span className={s.arrow} aria-hidden="true">↗</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
