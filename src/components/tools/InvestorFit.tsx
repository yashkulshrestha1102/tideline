'use client';

import { useState } from 'react';
import f from '@/components/forms/forms.module.css';
import { Stat } from './shared';
import s from './tools.module.css';

const STAGES = ['Pre-seed', 'Seed', 'Series A', 'Series B+'];
const SECTORS = ['Fintech', 'Climate', 'SaaS', 'Healthtech', 'D2C', 'Deeptech & AI', 'Agritech', 'Edtech', 'Other'];
const REGIONS = ['India', 'South-East Asia', 'Middle East', 'Europe', 'North America'];
const ESG = ['Not a focus', 'Nice to have', 'Core focus'];

type Side = { stages: string[]; sectors: string[]; min: number; max: number; regions: string[]; esg: string };

/** The same five factors Raisedesk uses, with transparent weights. */
const WEIGHTS = { stage: 30, sector: 25, ticket: 20, geo: 15, esg: 10 };

function Chips({ options, value, onChange, multi = true }: { options: string[]; value: string[]; onChange: (v: string[]) => void; multi?: boolean }) {
  return (
    <div className={f.chips}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            className={`${f.chip} ${on ? f.chipOn : ''}`}
            onClick={() => onChange(multi ? (on ? value.filter((x) => x !== o) : [...value, o]) : [o])}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

export default function InvestorFit() {
  const [startup, setStartup] = useState({ stage: 'Seed', sectors: ['SaaS'], round: 50000000, region: 'India', esg: 'Nice to have' });
  const [inv, setInv] = useState<Side>({ stages: ['Seed', 'Series A'], sectors: ['SaaS', 'Fintech'], min: 20000000, max: 80000000, regions: ['India'], esg: 'Nice to have' });

  const stage = inv.stages.includes(startup.stage) ? 100 : inv.stages.some((st) => Math.abs(STAGES.indexOf(st) - STAGES.indexOf(startup.stage)) === 1) ? 45 : 0;
  const overlap = startup.sectors.filter((x) => inv.sectors.includes(x)).length;
  const sector = startup.sectors.length ? Math.round((overlap / startup.sectors.length) * 100) : 0;
  // An investor usually takes 20–100% of a round: fit if their cheque range overlaps that band.
  const lo = startup.round * 0.2;
  const hi = startup.round;
  const ticket = inv.max >= lo && inv.min <= hi ? 100 : inv.max >= lo * 0.5 && inv.min <= hi * 1.5 ? 50 : 0;
  const geo = inv.regions.includes(startup.region) ? 100 : 0;
  const level = (e: string) => ESG.indexOf(e);
  const esg = level(inv.esg) <= level(startup.esg) ? 100 : level(inv.esg) - level(startup.esg) === 1 ? 50 : 0;

  const factors = [
    { key: 'Stage fit', score: stage, w: WEIGHTS.stage, note: stage === 100 ? 'They invest at your stage.' : stage ? 'Adjacent stage: possible, but ask about their appetite.' : 'Outside their stage. Usually a polite pass.' },
    { key: 'Sector thesis', score: sector, w: WEIGHTS.sector, note: sector === 100 ? 'Your sectors are inside their thesis.' : sector ? 'Partial overlap. Lead with the overlapping angle.' : 'No sector overlap.' },
    { key: 'Cheque size', score: ticket, w: WEIGHTS.ticket, note: ticket === 100 ? 'Their cheque fits your round.' : ticket ? 'Cheque size is a stretch either way.' : 'Their cheques are far from your round size.' },
    { key: 'Geography', score: geo, w: WEIGHTS.geo, note: geo ? 'They invest where you are based.' : 'They do not list your country. Check before reaching out.' },
    { key: 'ESG / impact', score: esg, w: WEIGHTS.esg, note: esg === 100 ? 'Your impact focus meets their expectations.' : esg ? 'They care a little more about impact than you show today.' : 'Impact is central for them; you will need a clear story.' },
  ];
  const total = Math.round(factors.reduce((a, x) => a + (x.score * x.w) / 100, 0));
  const blocker = stage === 0 || sector === 0 || ticket === 0;
  const tone = blocker ? 'bad' : total >= 75 ? 'good' : total >= 55 ? 'warn' : 'bad';

  return (
    <div className={s.panel}>
      <div className={s.card}>
        <h2>Your startup</h2>
        <div className={s.fields}>
          <div className={f.field}><span className={f.label}>Stage</span><Chips options={STAGES} value={[startup.stage]} multi={false} onChange={(v) => setStartup({ ...startup, stage: v[0] })} /></div>
          <div className={f.field}><span className={f.label}>Sectors</span><Chips options={SECTORS} value={startup.sectors} onChange={(v) => setStartup({ ...startup, sectors: v })} /></div>
          <label className={f.field}>
            <span className={f.label}>Round size (₹)</span>
            <input className={f.input} type="number" value={startup.round} onChange={(e) => setStartup({ ...startup, round: +e.target.value || 0 })} />
          </label>
          <div className={f.field}><span className={f.label}>Based in</span><Chips options={REGIONS} value={[startup.region]} multi={false} onChange={(v) => setStartup({ ...startup, region: v[0] })} /></div>
          <div className={f.field}><span className={f.label}>Impact / ESG in your business</span><Chips options={ESG} value={[startup.esg]} multi={false} onChange={(v) => setStartup({ ...startup, esg: v[0] })} /></div>
        </div>
        <h2 style={{ marginTop: 28 }}>The investor</h2>
        <div className={s.fields}>
          <div className={f.field}><span className={f.label}>Stages they invest in</span><Chips options={STAGES} value={inv.stages} onChange={(v) => setInv({ ...inv, stages: v })} /></div>
          <div className={f.field}><span className={f.label}>Their sectors</span><Chips options={SECTORS} value={inv.sectors} onChange={(v) => setInv({ ...inv, sectors: v })} /></div>
          <div className={s.row}>
            <label className={f.field}><span className={f.label}>Smallest cheque (₹)</span><input className={f.input} type="number" value={inv.min} onChange={(e) => setInv({ ...inv, min: +e.target.value || 0 })} /></label>
            <label className={f.field}><span className={f.label}>Largest cheque (₹)</span><input className={f.input} type="number" value={inv.max} onChange={(e) => setInv({ ...inv, max: +e.target.value || 0 })} /></label>
          </div>
          <div className={f.field}><span className={f.label}>Where they invest</span><Chips options={REGIONS} value={inv.regions} onChange={(v) => setInv({ ...inv, regions: v })} /></div>
          <div className={f.field}><span className={f.label}>How much they care about ESG</span><Chips options={ESG} value={[inv.esg]} multi={false} onChange={(v) => setInv({ ...inv, esg: v[0] })} /></div>
        </div>
      </div>

      <div className={s.card} style={{ position: 'sticky', top: 'calc(var(--nav-h) + 16px)' }}>
        <h2>Fit score</h2>
        <div className={s.results}>
          <Stat label="Overall fit" value={`${total} / 100`} sub={blocker ? 'A deal-breaker factor scored zero' : 'Weighted across five factors'} tone={tone} />
          <Stat label="Verdict" value={blocker ? 'Skip' : total >= 75 ? 'Strong fit' : total >= 55 ? 'Possible' : 'Weak'} sub={blocker ? 'Fix the red factor first' : total >= 75 ? 'Prioritise in your first wave' : 'Keep for a later wave'} tone={tone} />
        </div>
        {factors.map((x) => (
          <div key={x.key} className={s.factor}>
            <div className={s.factorTop}>
              <span>{x.key} <small>· weight {x.w}%</small></span>
              <b>{x.score}</b>
            </div>
            <div className={s.progress}><i style={{ width: `${x.score}%` }} /></div>
            <div className={s.factorNote}>{x.note}</div>
          </div>
        ))}
        <p className={s.verdict}>
          Want this done for you across hundreds of investors? <a href="/get-matched" style={{ color: 'var(--mint)' }}>Apply for Raisedesk early access</a> and our team will send you a ranked shortlist.
        </p>
      </div>
    </div>
  );
}
