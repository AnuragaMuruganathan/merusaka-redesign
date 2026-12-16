'use client';
import { useState } from 'react';
import { RESORT, SITE } from '@/lib/data';
import Slot from './Slot';
import MorphText from './MorphText';

export default function Resort() {
  const [k, setK] = useState(0);
  const x = RESORT[k];
  return (
    <section id="resort" className="sec resort" aria-labelledby="h-resort">
      <Slot id="resort" shape={x.shape} img={x.img} all={RESORT.map((r) => r.img)} alt={`${x.name} at Merusaka Nusa Dua`} />
      <div className="copy">
        <h2 id="h-resort">Days without a plan</h2>
        <ul className="words">
          {RESORT.map((r, i) => <li key={r.name}><button aria-pressed={i === k} onPointerEnter={(e) => e.pointerType === 'mouse' && setK(i)} onClick={() => setK(i)}>{r.name}</button></li>)}
        </ul>
        <p className="prose words-note" aria-live="polite"><MorphText text={x.text} /></p>
        <p><a className="link" href={SITE + x.href} target="_blank" rel="noopener">More<span className="vh"> about {x.name}</span></a></p>
      </div>
    </section>
  );
}
