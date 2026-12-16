'use client';
import { useState } from 'react';
import { BOOK, SITE, STAYS } from '@/lib/data';
import Slot from './Slot';
import MorphText from './MorphText';

const ALL = STAYS.flatMap((s) => s.items.map((x) => x.img));

export default function Rooms() {
  const [g, setG] = useState(0);
  const [i, setI] = useState(0);
  const r = STAYS[g].items[i];
  return (
    <section id="rooms" className="sec rooms" aria-labelledby="h-rooms">
      <div className="copy">
        <h2 id="h-rooms">455 ways to wake</h2>
        <div className="kinds" role="group" aria-label="Type of stay">
          {STAYS.map((s, k) => (
            <button key={s.group} aria-pressed={k === g} onClick={() => { setG(k); setI(0); }}>
              <i style={{ maskImage: `url(/shape/${s.shape}.svg)`, WebkitMaskImage: `url(/shape/${s.shape}.svg)` }} aria-hidden="true" />{s.group}
            </button>
          ))}
        </div>
        <ul className="rows">
          {STAYS[g].items.map((x, k) => (
            <li key={k}><button aria-pressed={k === i} onClick={() => setI(k)}><MorphText text={x.name} /></button></li>
          ))}
        </ul>
        <dl className="spec" aria-live="polite">
          <div><dt>Size</dt><dd><MorphText text={`${r.size} m²`} /></dd></div>
          <div><dt>Sleeps</dt><dd><MorphText text={String(r.guests)} /></dd></div>
          <div><dt>Outlook</dt><dd><MorphText text={r.view} /></dd></div>
        </dl>
        <p className="acts">
          <a className="btn" href={BOOK} target="_blank" rel="noopener">Book This Stay</a>
          <a className="link" href={SITE + r.href} target="_blank" rel="noopener">Details<span className="vh"> for {r.name}</span></a>
        </p>
      </div>
      <Slot id="rooms" shape={STAYS[g].shape} img={r.img} all={ALL} alt={`${r.name} at Merusaka Nusa Dua`} />
    </section>
  );
}
