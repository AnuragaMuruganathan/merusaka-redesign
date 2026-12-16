'use client';
import { useState } from 'react';
import { HALLS } from '@/lib/data';
import Slot from './Slot';
import MorphText from './MorphText';

const MAX = 1000;
const toN = (v: number) => { const n = 2 * Math.pow(MAX / 2, v / 100); return n < 30 ? Math.round(n) : n < 100 ? Math.round(n / 5) * 5 : Math.round(n / 10) * 10; };
const toV = (n: number) => (Math.log(n / 2) / Math.log(MAX / 2)) * 100;
const fmt = new Intl.NumberFormat('en-US');

export default function Events() {
  const [v, setV] = useState(() => +toV(60).toFixed(3));
  const n = Math.min(MAX, toN(v));
  const pick = HALLS.find((h) => h.cap >= n) ?? HALLS[HALLS.length - 1];
  return (
    <section id="weddings" className="sec events" aria-labelledby="h-events">
      <div className="copy">
        <h2 id="h-events">How many are you bringing?</h2>
        <div className="count">
          <output htmlFor="guests">{fmt.format(n)}</output>
          <label htmlFor="guests">guests</label>
        </div>
        <input id="guests" name="guests" type="range" min={0} max={100} step="any" value={v} onChange={(e) => setV(+e.target.value)}
          onKeyDown={(e) => { const d = { ArrowRight: 2, ArrowUp: 2, ArrowLeft: -2, ArrowDown: -2 }[e.key]; if (d) { e.preventDefault(); setV((x) => Math.min(100, Math.max(0, x + d))); } }}
          aria-valuetext={`${n} guests`} style={{ '--v': `${v}%` } as React.CSSProperties} />
        <div className="pick" aria-live="polite">
          <h3><MorphText text={pick.name} /></h3>
          <p className="prose">{pick.text} Up to {fmt.format(pick.cap)}.</p>
        </div>
        <p className="acts">
          <a className="btn" href="https://merusaka.com/weddings/" target="_blank" rel="noopener">Plan a Wedding</a>
          <a className="link" href="https://merusaka.com/meetings/" target="_blank" rel="noopener">Meetings &amp; events</a>
        </p>
      </div>
      {/* the arch is as wide as the party is big */}
      <Slot id="weddings" shape="arch" img={pick.img} grow={+(0.4 + 0.6 * (v / 100) ** 1.15).toFixed(3)} all={HALLS.map((x) => x.img)} alt={`${pick.name} at Merusaka Nusa Dua`} />
    </section>
  );
}
