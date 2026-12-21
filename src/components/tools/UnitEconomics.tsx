'use client';

import { useState } from 'react';
import { NumField, Stat, inr } from './shared';
import s from './tools.module.css';

export default function UnitEconomics() {
  const [spend, setSpend] = useState(500000);
  const [newCust, setNewCust] = useState(50);
  const [arpu, setArpu] = useState(2500);
  const [margin, setMargin] = useState(70);
  const [churn, setChurn] = useState(3);

  const cac = newCust > 0 ? spend / newCust : NaN;
  const monthlyGross = arpu * (margin / 100);
  const lifetime = churn > 0 ? 100 / churn : NaN; // months
  const ltv = monthlyGross * lifetime;
  const ratio = ltv / cac;
  const payback = monthlyGross > 0 ? cac / monthlyGross : NaN;

  const ratioTone = !Number.isFinite(ratio) ? undefined : ratio >= 3 ? 'good' : ratio >= 1.5 ? 'warn' : 'bad';
  const payTone = !Number.isFinite(payback) ? undefined : payback <= 12 ? 'good' : payback <= 24 ? 'warn' : 'bad';

  return (
    <div className={s.panel}>
      <div className={s.card}>
        <h2>Your numbers</h2>
        <div className={s.fields}>
          <div className={s.row}>
            <NumField label="Sales & marketing spend" suffix="₹ in the period" value={spend} onChange={setSpend} step={10000} />
            <NumField label="New customers in the period" value={newCust} onChange={setNewCust} step={1} />
          </div>
          <NumField label="Average revenue per customer per month (ARPU)" suffix="₹" value={arpu} onChange={setArpu} step={100} />
          <div className={s.row}>
            <NumField label="Gross margin" suffix="%" value={margin} onChange={setMargin} step={1} hint="Revenue minus direct costs of serving the customer" />
            <NumField label="Monthly churn" suffix="% of customers lost per month" value={churn} onChange={setChurn} step={0.1} />
          </div>
        </div>
      </div>
      <div className={s.card}>
        <h2>Your unit economics</h2>
        <div className={s.results}>
          <Stat label="CAC (cost to acquire a customer)" value={inr(cac)} sub="Spend ÷ new customers" />
          <Stat label="LTV (gross profit per customer)" value={inr(ltv)} sub={Number.isFinite(lifetime) ? `ARPU × margin × ${lifetime.toFixed(0)}-month average life` : 'No churn entered'} />
          <Stat label="LTV : CAC" value={Number.isFinite(ratio) ? `${ratio.toFixed(1)} : 1` : '—'} sub="3 : 1 or better is a common benchmark" tone={ratioTone} />
          <Stat label="CAC payback" value={Number.isFinite(payback) ? `${payback.toFixed(1)} months` : '—'} sub="Months of gross profit to earn back CAC" tone={payTone} />
        </div>
        <p className={s.verdict}>
          {!Number.isFinite(ratio)
            ? 'Fill in every field to see your ratios.'
            : ratio >= 3 && payback <= 12
              ? 'Healthy: each customer is worth comfortably more than they cost, and you earn back acquisition cost within a year. Investors will want to see this hold as you scale spend.'
              : ratio >= 1.5
                ? 'Workable but tight. Look at lowering CAC (better channels, referrals), raising ARPU (pricing, upsell) or cutting churn before you pour more money into growth.'
                : 'Each customer currently costs more than they return. Fix retention or acquisition cost before scaling marketing spend.'}
        </p>
      </div>
    </div>
  );
}
