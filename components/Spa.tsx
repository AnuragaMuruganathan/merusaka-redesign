'use client';
import { useState } from 'react';
import { DESKS, wa } from '@/lib/data';
import Slot from './Slot';
import MorphText from './MorphText';

const CARE = [
  { name: 'Balinese massage', time: '60 or 90 min', price: 'from IDR 950,000', note: 'Long palm strokes, aromatic oil.', shape: 'frangipani', img: 's-massage', alt: 'Guest receiving a Balinese massage with a frangipani flower in their hair' },
  { name: 'Dewi Parwati ritual', time: '3 hours', price: 'IDR 3,300,000', note: 'Seven steps, from foot ritual to facial.', shape: 'lotus', img: 's-dewi', alt: 'Frangipani, oils and scrubs arranged in a woven basket' },
] as const;

export default function Spa() {
  const [k, setK] = useState(0);
  const c = CARE[k];
  return (
    <section id="spa" className="sec spa" aria-labelledby="h-spa">
      <Slot id="spa" shape={c.shape} img={c.img} all={CARE.map((x) => x.img)} alt={c.alt} />
      <div className="copy">
        <h2 id="h-spa">Seven goddesses, one quiet room</h2>
        <div className="treats">
          {CARE.map((x, i) => <button key={x.name} aria-pressed={k === i} onClick={() => setK(i)}><strong>{x.name}</strong><span>{x.time}</span></button>)}
        </div>
        <p className="spa-note" aria-live="polite"><span className="prose"><MorphText text={c.note} /></span><b><MorphText text={c.price} /></b></p>
        <p className="acts">
          <a className="btn" href={wa(DESKS[3].wa, `Hi, I would like to book the ${c.name} at Merusaka Nusa Dua`)} target="_blank" rel="noopener">Book on WhatsApp</a>
          <a className="link" href="https://merusaka.com/spa/" target="_blank" rel="noopener">All treatments</a>
        </p>
      </div>
    </section>
  );
}
