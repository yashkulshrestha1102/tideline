'use client';

import { useState } from 'react';
import f from '@/components/forms/forms.module.css';
import { NumField, Stat, inr, pct } from './shared';
import s from './tools.module.css';

type Holder = { name: string; pct: number };

export default function DilutionCalculator() {
  const [holders, setHolders] = useState<Holder[]>([
    { name: 'Founder 1', pct: 45 },
    { name: 'Founder 2', pct: 45 },
    { name: 'Angel investors', pct: 10 },
  ]);
  const [pool, setPool] = useState(0);
  const [preMoney, setPreMoney] = useState(200000000);
  const [invest, setInvest] = useState(50000000);
  const [targetPool, setTargetPool] = useState(10);
  const [poolPreMoney, setPoolPreMoney] = useState(true);

  const existingTotal = holders.reduce((a, h) => a + h.pct, 0) + pool;
  const post = preMoney + invest;
  const investorPct = (invest / post) * 100;

  // Ownership after the round (as % of post-money, fully diluted).
  let scale: number; // multiplier applied to each existing holder's %
  let poolAfter: number;
  let investorAfter: number;
  if (poolPreMoney) {
    // Pool top-up comes out of existing holders before the new money.
    poolAfter = Math.max(targetPool, (pool / existingTotal) * (100 - investorPct));
    investorAfter = investorPct;
    const oldNonPool = existingTotal - pool;
    scale = oldNonPool > 0 ? (100 - investorPct - poolAfter) / oldNonPool : 0;
  } else {
    // Pool created after the money: everyone, including the investor, is diluted by the new shares.
    const pf = (pool / existingTotal) * (100 - investorPct); // old pool after the money
    const t = targetPool > pf ? ((targetPool - pf) / (100 - pf)) * 100 : 0; // new shares as % of final
    const shrink = 1 - t / 100;
    scale = ((100 - investorPct) / existingTotal) * shrink;
    poolAfter = pf * shrink + t;
    investorAfter = investorPct * shrink;
  }
  const rows = holders.map((h) => ({ ...h, after: h.pct * scale }));
  const effectivePre = poolPreMoney ? post * (1 - investorPct / 100 - poolAfter / 100 + ((pool / existingTotal) * (100 - investorPct)) / 100) : preMoney;
  const founders = rows.filter((r) => /founder/i.test(r.name)).reduce((a, r) => a + r.after, 0);

  const setHolder = (i: number, patch: Partial<Holder>) => setHolders((hs) => hs.map((h, j) => (j === i ? { ...h, ...patch } : h)));

  return (
    <div className={s.panel}>
      <div className={s.card}>
        <h2>Cap table before the round</h2>
        <div className={s.fields}>
          {holders.map((h, i) => (
            <div key={i} className={s.row}>
              <label className={f.field}>
                <span className={f.label}>Shareholder</span>
                <input className={f.input} value={h.name} onChange={(e) => setHolder(i, { name: e.target.value })} />
              </label>
              <NumField label="Ownership" suffix="%" value={h.pct} onChange={(v) => setHolder(i, { pct: v })} step={0.5} />
            </div>
          ))}
          <div className={s.actions} style={{ marginTop: 0 }}>
            <button type="button" className={s.smallBtn} onClick={() => setHolders((hs) => [...hs, { name: `Shareholder ${hs.length + 1}`, pct: 0 }])}>+ Add shareholder</button>
            {holders.length > 1 && (
              <button type="button" className={s.smallBtn} onClick={() => setHolders((hs) => hs.slice(0, -1))}>− Remove last</button>
            )}
          </div>
          <NumField label="Existing ESOP pool" suffix="%" value={pool} onChange={setPool} step={0.5} />
          {Math.abs(existingTotal - 100) > 0.01 && (
            <span className={f.error}>Shareholders plus pool add up to {existingTotal.toFixed(1)}%. Make them total 100%.</span>
          )}
          <h3 style={{ margin: '8px 0 0' }}>The new round</h3>
          <div className={s.row}>
            <NumField label="Pre-money valuation" suffix="₹" value={preMoney} onChange={setPreMoney} step={1000000} />
            <NumField label="Investment" suffix="₹" value={invest} onChange={setInvest} step={1000000} />
          </div>
          <NumField label="ESOP pool after the round" suffix="%" value={targetPool} onChange={setTargetPool} step={0.5} hint="Investors often ask for 10–15% at seed" />
          <label className={s.item} style={{ marginTop: 0 }}>
            <input type="checkbox" checked={poolPreMoney} onChange={(e) => setPoolPreMoney(e.target.checked)} />
            <div>
              <b>Pool is created in the pre-money (common)</b>
              <span>The pool top-up dilutes only existing shareholders, not the new investor.</span>
            </div>
          </label>
        </div>
      </div>

      <div className={s.card}>
        <h2>After the round</h2>
        <div className={s.results}>
          <Stat label="Post-money valuation" value={inr(post)} sub="Pre-money + investment" />
          <Stat label="New investor owns" value={pct(investorAfter)} sub="Investment ÷ post-money" />
          <Stat label="Founders together" value={pct(founders)} sub="Rows with “Founder” in the name" tone={founders >= 50 ? 'good' : founders >= 35 ? 'warn' : 'bad'} />
          <Stat label="Effective pre-money" value={inr(effectivePre)} sub={poolPreMoney ? 'Headline pre-money minus the pool top-up' : 'Same as headline'} />
        </div>
        <table className={s.table}>
          <thead>
            <tr><th>Shareholder</th><th>Before</th><th>After</th></tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}><td>{r.name}</td><td>{pct(r.pct)}</td><td><b>{pct(r.after)}</b></td></tr>
            ))}
            <tr><td>ESOP pool</td><td>{pct(pool)}</td><td><b>{pct(poolAfter)}</b></td></tr>
            <tr><td>New investor</td><td>—</td><td><b>{pct(investorAfter)}</b></td></tr>
          </tbody>
        </table>
        <p className={s.verdict}>
          {poolPreMoney
            ? `Because the ${targetPool}% pool sits in the pre-money, your effective valuation is ${inr(effectivePre)}, not ${inr(preMoney)}. Negotiate the pool size against a real hiring plan.`
            : 'With the pool created after the money, the new investor shares the dilution from the pool.'}{' '}
          Convertible notes, CCPS conversion terms and liquidation preferences can change these numbers; check them with your adviser.
        </p>
      </div>
    </div>
  );
}
