'use client';
import { useState, type CSSProperties } from 'react';
import { BOOK, DESKS, wa } from '@/lib/data';
import Slot from './Slot';

export default function Contact() {
  const [k, setK] = useState(0);
  const [notes, setNotes] = useState(() => DESKS.map((d) => d.text)); // each leaf keeps what was written on it
  const d = DESKS[k];
  return (
    <section id="contact" className="sec contact" aria-labelledby="h-contact">
      <Slot id="contact" shape={d.shape} img={d.img} all={DESKS.map((x) => x.img)} alt={d.alt} />
      <div className="copy">
        <h2 id="h-contact">Write to us</h2>
        <ul className="leaves">
          {DESKS.map((x, i) => (
            <li key={x.desk} className={i === k ? 'leaf on' : 'leaf'} style={{ '--fan': (i - 1.5) * 34 } as CSSProperties}>
              <h3><button aria-expanded={i === k} aria-controls={`note-${i}`} onClick={() => setK(i)}><span>{x.ask}</span><span>{x.desk}</span></button></h3>
              <div className="fold" id={`note-${i}`} inert={i !== k}>
                <div className="note">
                  <form onSubmit={(e) => { e.preventDefault(); window.open(wa(x.wa, notes[i].trim()), '_blank', 'noopener'); }}>
                    <p className="to"><label htmlFor={`msg-${i}`}>To {x.desk}</label><span className="num">{x.tel}</span></p>
                    <textarea id={`msg-${i}`} aria-label={`Your message to ${x.desk}`} value={notes[i]} onChange={(e) => {
                      const t = e.currentTarget;
                      setNotes((n) => n.map((v, j) => (j === i ? t.value : v)));
                      t.toggleAttribute('data-lenis-prevent', t.scrollHeight > t.clientHeight + 2); // a long note scrolls by itself
                    }} />
                    <p className="acts">
                      <button className="btn">Send on WhatsApp</button>
                      {x.desk === 'Reservations' && <a className="link" href={BOOK} target="_blank" rel="noopener">Book online</a>}
                    </p>
                  </form>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <address className="reach">
          <a href="https://www.google.com/maps/search/?api=1&query=Merusaka+Nusa+Dua+Bali" target="_blank" rel="noopener">Nusa Dua Lot S-3, Badung, Bali 80363</a>
          <a className="num" href="tel:+623612002900">+62&nbsp;361&nbsp;2002900</a>
          <a href="mailto:hello.merusaka@meruhotels.com"><span className="full">hello.merusaka@meruhotels.com</span><span className="brief">Email us</span></a>
        </address>
      </div>
    </section>
  );
}
