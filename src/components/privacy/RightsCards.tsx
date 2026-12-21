'use client';

import { Icon, type IconName } from '@/components/ui/Icons';
import { rights, type RightId } from '@/lib/privacy';
import s from './rights.module.css';

export const PICK_RIGHT_EVENT = 'rd-pick-right';

const icons: Record<RightId, IconName> = {
  access: 'eye',
  correction: 'doc',
  erasure: 'shield',
  withdraw: 'filter',
  nominate: 'users',
  grievance: 'chat',
};

/** Each card opens the request form below with that request already chosen. */
export default function RightsCards() {
  const pick = (id: RightId) => {
    window.dispatchEvent(new CustomEvent(PICK_RIGHT_EVENT, { detail: id }));
    document.getElementById('request')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <div className={s.grid}>
      {rights.map((r) => (
        <button key={r.id} type="button" className={`${s.card} ${s.cardBtn}`} onClick={() => pick(r.id)} data-cursor="Start">
          <span className={s.cardIcon}>
            <Icon name={icons[r.id]} size={22} />
          </span>
          <h3>{r.title}</h3>
          <p>{r.text}</p>
          <span className={s.law}>{r.law} · Make this request →</span>
        </button>
      ))}
    </div>
  );
}
