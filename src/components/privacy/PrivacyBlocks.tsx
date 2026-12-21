import { grievanceOfficer as g, processors, purposes } from '@/lib/privacy';
import s from './privacy.module.css';

/** Rule 3(a)–(b): itemised personal data, each with its specific purpose. */
export function PurposeList() {
  return (
    <div className={s.purposes}>
      {purposes.map((p) => (
        <div key={p.id} className={s.purpose} id={`purpose-${p.id}`}>
          <div className={s.purposeHead}>
            <h3>{p.title}</h3>
            <span className={s.tag}>{p.where}</span>
          </div>
          <dl className={s.dl}>
            <dt>Data</dt>
            <dd>
              <ul>
                {p.data.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </dd>
            <dt>Purpose</dt>
            <dd>{p.purpose}</dd>
            <dt>Legal basis</dt>
            <dd>{p.basis}</dd>
            <dt>Kept for</dt>
            <dd>{p.retention}</dd>
          </dl>
        </div>
      ))}
    </div>
  );
}

export function ProcessorTable() {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <thead>
          <tr>
            <th>Processor</th>
            <th>What they do for us</th>
            <th>Where</th>
          </tr>
        </thead>
        <tbody>
          {processors.map((p) => (
            <tr key={p.name}>
              <td><b>{p.name}</b></td>
              <td>{p.role}</td>
              <td>{p.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GrievanceCard() {
  return (
    <div className={s.officer}>
      <span className={s.officerRole}>{g.role}</span>
      <h3>{g.name}</h3>
      <p>
        Email: <a href={`mailto:${g.email}?subject=Raisedesk%20data%20privacy%20grievance`}>{g.email}</a>
      </p>
      <p>
        Phone: <a href={`tel:${g.phoneHref}`}>{g.phone}</a>
      </p>
      <p>Hours: {g.hours}</p>
      <p>
        We acknowledge every grievance {g.acknowledge} and resolve it {g.resolve}.
      </p>
    </div>
  );
}
