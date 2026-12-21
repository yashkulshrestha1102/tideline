'use client';

import { useMemo, useState } from 'react';
import { NumField, Stat, inr } from './shared';
import s from './tools.module.css';

const MONTHS = 36;

export default function RunwayCalculator() {
  const [cash, setCash] = useState(12000000);
  const [costs, setCosts] = useState(1400000);
  const [revenue, setRevenue] = useState(400000);
  const [revGrowth, setRevGrowth] = useState(5);
  const [costGrowth, setCostGrowth] = useState(2);
  const [raiseMonths, setRaiseMonths] = useState(6);

  const r = useMemo(() => {
    const rows: { m: number; label: string; rev: number; cost: number; bal: number }[] = [];
    let bal = cash;
    let rev = revenue;
    let cost = costs;
    let zeroAt: number | null = null;
    const start = new Date();
    for (let m = 1; m <= MONTHS; m++) {
      bal += rev - cost;
      const d = new Date(start.getFullYear(), start.getMonth() + m, 1);
      rows.push({ m, label: d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }), rev, cost, bal });
      if (bal < 0 && zeroAt === null) zeroAt = m;
      rev *= 1 + revGrowth / 100;
      cost *= 1 + costGrowth / 100;
    }
    const netBurn = costs - revenue;
    const simpleRunway = netBurn > 0 ? cash / netBurn : Infinity;
    let runway = Infinity;
    if (zeroAt !== null) {
      const prev = zeroAt === 1 ? cash : rows[zeroAt - 2].bal;
      const cur = rows[zeroAt - 1].bal;
      runway = zeroAt - 1 + prev / (prev - cur);
    }
    const breakEven = rows.find((x) => x.rev >= x.cost);
    const dateAt = (months: number) => {
      const d = new Date(start.getFullYear(), start.getMonth() + Math.floor(months), 1);
      return d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    };
    return { rows, netBurn, simpleRunway, runway, zeroAt, breakEven, dateAt };
  }, [cash, costs, revenue, revGrowth, costGrowth]);

  const finite = Number.isFinite(r.runway);
  const startRaise = finite ? r.runway - raiseMonths - 3 : Infinity;
  const tone = !finite ? 'good' : r.runway >= 18 ? 'good' : r.runway >= 9 ? 'warn' : 'bad';

  // chart
  const W = 560;
  const H = 200;
  const vals = r.rows.map((x) => x.bal);
  const max = Math.max(cash, ...vals);
  const min = Math.min(0, ...vals);
  const y = (v: number) => H - 10 - ((v - min) / (max - min || 1)) * (H - 20);
  const x = (i: number) => (i / (MONTHS - 1)) * W;
  const path = vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');

  return (
    <div className={s.panel}>
      <div className={s.card}>
        <h2>Your numbers</h2>
        <div className={s.fields}>
          <NumField label="Cash in the bank today" suffix="₹" value={cash} onChange={setCash} step={10000} />
          <div className={s.row}>
            <NumField label="Monthly costs" suffix="₹" value={costs} onChange={setCosts} step={10000} hint="Salaries, rent, tools, marketing…" />
            <NumField label="Monthly revenue" suffix="₹" value={revenue} onChange={setRevenue} step={10000} hint="Cash actually collected" />
          </div>
          <div className={s.row}>
            <NumField label="Revenue growth / month" suffix="%" value={revGrowth} onChange={setRevGrowth} step={0.5} />
            <NumField label="Cost growth / month" suffix="%" value={costGrowth} onChange={setCostGrowth} step={0.5} />
          </div>
          <NumField label="How long a raise takes you" suffix="months" value={raiseMonths} onChange={setRaiseMonths} step={1} hint="From first preparation to money in the bank. 4–6 is common." />
        </div>
      </div>

      <div className={s.card}>
        <h2>Your runway</h2>
        <div className={s.results}>
          <Stat label="Net burn this month" value={r.netBurn > 0 ? inr(r.netBurn) : 'Profitable'} sub="Costs minus revenue" />
          <Stat label="Runway (with growth)" value={finite ? `${r.runway.toFixed(1)} months` : '36+ months'} sub={finite ? `Cash runs out around ${r.dateAt(r.runway)}` : 'Cash lasts beyond 3 years'} tone={tone} />
          <Stat label="Simple runway (no growth)" value={Number.isFinite(r.simpleRunway) ? `${r.simpleRunway.toFixed(1)} months` : 'No burn'} sub="Cash ÷ today’s net burn" />
          <Stat
            label="Start raising by"
            value={!finite ? 'No rush' : startRaise <= 0 ? 'Now' : r.dateAt(startRaise).replace(/ \d{4}$/, '')}
            sub={!finite ? 'You are not running out of cash' : startRaise <= 0 ? 'Your runway is shorter than a raise + 3-month buffer' : `Raise time + 3-month buffer · ${r.dateAt(startRaise)}`}
            tone={!finite ? 'good' : startRaise <= 0 ? 'bad' : startRaise < 3 ? 'warn' : 'good'}
          />
        </div>
        <svg className={s.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Cash balance over the next 36 months">
          <line x1="0" x2={W} y1={y(0)} y2={y(0)} stroke="rgba(255,143,125,.5)" strokeDasharray="4 4" />
          <path d={path} fill="none" stroke="#66BEAC" strokeWidth="2.5" />
          <text x="4" y={y(0) - 6} fill="#ff8f7d" fontSize="11">₹0</text>
          <text x={W - 4} y={H - 2} fill="#98A3A0" fontSize="11" textAnchor="end">36 months</text>
        </svg>
        <p className={s.verdict}>
          {!finite
            ? 'At these numbers your revenue covers your costs before cash runs out. Raise when it helps you grow faster, not because you must.'
            : r.runway < raiseMonths + 3
              ? 'Your runway is shorter than a typical raise plus a safety buffer. Start now, talk to existing investors about a bridge, and look at costs you can delay.'
              : `You have time. Plan to start preparing your round by ${r.dateAt(startRaise)} so you are never raising with less than ${raiseMonths + 3} months of cash.`}
          {r.breakEven && ` Revenue overtakes costs around ${r.breakEven.label}.`}
        </p>
        <table className={s.table}>
          <thead>
            <tr><th>Month</th><th>Revenue</th><th>Costs</th><th>Cash</th></tr>
          </thead>
          <tbody>
            {r.rows.filter((_, i) => i % 3 === 2).slice(0, 8).map((row) => (
              <tr key={row.m}>
                <td>{row.label}</td>
                <td>{inr(row.rev)}</td>
                <td>{inr(row.cost)}</td>
                <td><b>{inr(row.bal)}</b></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
