'use client';

import { useEffect, useState } from 'react';
import f from '@/components/forms/forms.module.css';
import s from './tools.module.css';

/** ₹ in Indian style: ₹12.5 L, ₹3.2 Cr */
export function inr(v: number) {
  if (!Number.isFinite(v)) return '—';
  const a = Math.abs(v);
  const sign = v < 0 ? '−' : '';
  if (a >= 1e7) return `${sign}₹${(a / 1e7).toFixed(a >= 1e9 ? 0 : 2)} Cr`;
  if (a >= 1e5) return `${sign}₹${(a / 1e5).toFixed(2)} L`;
  return `${sign}₹${Math.round(a).toLocaleString('en-IN')}`;
}

export const pct = (v: number, d = 1) => (Number.isFinite(v) ? `${v.toFixed(d)}%` : '—');

export function NumField({
  label,
  value,
  onChange,
  hint,
  suffix,
  step = 'any',
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  hint?: string;
  suffix?: string;
  step?: number | 'any';
  min?: number;
}) {
  const [text, setText] = useState(String(value));
  useEffect(() => {
    if (Number(text) !== value) setText(String(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <label className={f.field}>
      <span className={f.label}>
        {label}
        {suffix && <span className={s.hint}> ({suffix})</span>}
      </span>
      <input
        className={f.input}
        type="number"
        inputMode="decimal"
        step={step}
        min={min}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          const n = parseFloat(e.target.value);
          onChange(Number.isFinite(n) ? n : 0);
        }}
      />
      {hint && <span className={s.hint}>{hint}</span>}
    </label>
  );
}

export function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: 'good' | 'warn' | 'bad' }) {
  return (
    <div className={`${s.stat} ${tone ? s[tone] : ''}`}>
      <small>{label}</small>
      <b>{value}</b>
      {sub && <span>{sub}</span>}
    </div>
  );
}

/** Checklist state saved in this browser only (localStorage). */
export function useSavedChecks(key: string) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      /* storage blocked */
    }
  }, [key]);
  const toggle = (id: string) =>
    setChecked((c) => {
      const next = { ...c, [id]: !c[id] };
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* storage blocked */
      }
      return next;
    });
  const reset = () => {
    setChecked({});
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* storage blocked */
    }
  };
  return { checked, toggle, reset };
}

export type CheckGroup = { title: string; items: { id: string; title: string; text?: React.ReactNode }[] };

/** Generic checklist UI with overall progress, per-group counts, print and reset. */
export function Checklist({ storageKey, groups, doneText }: { storageKey: string; groups: CheckGroup[]; doneText: string }) {
  const { checked, toggle, reset } = useSavedChecks(storageKey);
  const all = groups.flatMap((g) => g.items);
  const done = all.filter((i) => checked[i.id]).length;
  const percent = Math.round((done / all.length) * 100);
  return (
    <div className={s.panelWide}>
      <div className={s.card}>
        <div className={s.progressRow}>
          <span>
            <b>{percent}%</b> ready · {done} of {all.length} done
          </span>
          <span>{percent === 100 ? doneText : 'Saved in this browser'}</span>
        </div>
        <div className={s.progress} role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
          <i style={{ width: `${percent}%` }} />
        </div>
        {groups.map((g) => {
          const gDone = g.items.filter((i) => checked[i.id]).length;
          return (
            <div key={g.title} className={s.group}>
              <h3>
                {g.title} <small>{gDone}/{g.items.length}</small>
              </h3>
              {g.items.map((i) => (
                <label key={i.id} className={`${s.item} ${checked[i.id] ? s.itemOn : ''}`}>
                  <input type="checkbox" checked={!!checked[i.id]} onChange={() => toggle(i.id)} />
                  <div>
                    <b>{i.title}</b>
                    {i.text && <span>{i.text}</span>}
                  </div>
                </label>
              ))}
            </div>
          );
        })}
        <div className={s.actions}>
          <button type="button" className={s.smallBtn} onClick={() => window.print()}>Print / save as PDF</button>
          <button type="button" className={s.smallBtn} onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  );
}
