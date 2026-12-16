'use client';
import { useState } from 'react';
import { BOOK, FESTIVE, SITE, DESKS, wa } from '@/lib/data';
import Slot from './Slot';
import MorphText from './MorphText';

const rp = (n: number) => `IDR ${new Intl.NumberFormat('en-US').format(n)} net`;
const STAY = [
  { big: '15% off', name: 'December Escape', text: 'Stays to 23 December', href: BOOK },
  { big: '30 days ahead', name: 'Advance Purchase', text: 'Breakfast for two, 10% off spa', href: 'https://www.swiftbook.io/inst/#home?propertyId=2187&PackageID=261900000000261&ap=30' },
  { big: 'All-inclusive', name: 'Code ALLIN', text: 'Two nights or more', href: SITE + '/offer/all-inclusive-package/' },
];

export default function Offers() {
  const [i, setI] = useState(3);
  const f = FESTIVE[i];
  return (
    <section id="offers" className="sec offers" aria-labelledby="h-offers">
      <div className="copy">
        <h2 id="h-offers">Five nights in December</h2>
        <ul className="nights">
          {FESTIVE.map((x, k) => <li key={x.day}><button aria-pressed={k === i} onClick={() => setI(k)}>{x.day}<span className="vh"> December, {x.name}</span></button></li>)}
        </ul>
        <div className="pick" aria-live="polite">
          <h3><MorphText text={f.name} /></h3>
          <p className="prose">{f.where}, {f.time}. {f.price ? rp(f.price) : 'Included with your stay that night'}.</p>
        </div>
        <p className="acts"><a className="btn" href={wa(DESKS[2].wa, `Hi, I would like to know more about ${f.name} on ${f.day} December 2026`)} target="_blank" rel="noopener">Reserve on WhatsApp</a></p>
      </div>
      <Slot id="offers" shape={f.shape} img={f.img} all={FESTIVE.map((x) => x.img)} alt={f.alt} />
      <div className="copy stays">
        <h3 className="vh">Offers for your stay</h3>
        <ul>
          {STAY.map((s) => <li key={s.name}><a href={s.href} target="_blank" rel="noopener"><strong>{s.big}</strong><span>{s.name}</span><em>{s.text}</em></a></li>)}
        </ul>
      </div>
    </section>
  );
}
