'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SITE, VENUES } from '@/lib/data';
import { reduced } from '@/lib/stage';
import Slot from './Slot';
import MorphText from './MorphText';

const C = 200, RING = 176;
const hm = (h: number) => `${String(Math.floor(h) % 24).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
const at = (h: number, r: number) => { const a = (h / 24) * 2 * Math.PI; return [C + r * Math.sin(a), C - r * Math.cos(a)]; };
const arc = (a: number, b: number) => { const [x0, y0] = at(a, RING), [x1, y1] = at(b, RING); return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${RING} ${RING} 0 ${b - a > 12 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
const open = (v: (typeof VENUES)[number], h: number) => h >= v.open && h < v.close;
/** whatever opened most recently is the freshest answer */
const freshest = (h: number) => VENUES.reduce((m, v, i) => (open(v, h) && (m < 0 || v.open > VENUES[m].open) ? i : m), -1);

export default function Dining() {
  const [h, setH] = useState(19);
  const [i, setI] = useState(7);
  const svg = useRef<SVGSVGElement>(null), path = useRef<SVGPathElement>(null);
  const span = useRef({ a: VENUES[7].open, b: VENUES[7].close });
  const v = VENUES[i], count = VENUES.filter((x) => open(x, h)).length;

  const turn = (x: number) => { const n = Math.min(23.75, Math.max(0, Math.round(x * 4) / 4)); setH(n); const f = freshest(n); if (f >= 0) setI(f); };
  useEffect(() => {
    const [H, M] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Makassar', hour: '2-digit', minute: '2-digit' }).format(new Date()).split(':').map(Number);
    turn(H + M / 60);
  }, []);
  useEffect(() => {
    const s = span.current, d = () => path.current?.setAttribute('d', arc(s.a, s.b - 0.01));
    if (reduced()) { s.a = v.open; s.b = v.close; d(); return; }
    const tw = gsap.to(s, { a: v.open, b: v.close, duration: 0.9, ease: 'power3.inOut', onUpdate: d });
    return () => { tw.kill(); };
  }, [v]);

  const drag = (e: React.PointerEvent) => {
    if (e.type === 'pointerdown') { (e.currentTarget as Element).setPointerCapture(e.pointerId); (e.currentTarget as SVGElement).focus(); }
    else if (!(e.buttons & 1)) return;
    const r = svg.current!.getBoundingClientRect(), a = Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2));
    const n = ((a / (2 * Math.PI)) * 24 + 24) % 24;
    if (e.type === 'pointerdown' || Math.abs(n - h) < 12) turn(n);
  };
  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5, PageUp: 3, PageDown: -3 }[e.key];
    if (d) { e.preventDefault(); turn(h + d); } else if (e.key === 'Home') { e.preventDefault(); turn(7); } else if (e.key === 'End') { e.preventDefault(); turn(23.75); }
  };
  const [kx, ky] = at(h, RING);
  return (
    <section id="dining" className="sec dining" aria-labelledby="h-dining">
      <div className="copy">
        <h2 id="h-dining">Hungry at <span className="when"><time>{hm(h)}</time>?</span></h2>
        <div className="pick" aria-live="polite">
          <h3><MorphText text={v.name} /></h3>
          <p className="prose">{v.text}</p>
        </div>
        <p className="acts"><a className="btn" href={SITE + v.href} target="_blank" rel="noopener">Menu &amp; Tables<span className="vh"> at {v.name}</span></a></p>
      </div>
      <div className="dial">
        <Slot id="dining" shape="plate" img={v.img} all={VENUES.map((x) => x.img)} alt={`${v.name}, ${v.place.toLowerCase()}`} />
        <svg ref={svg} viewBox="0 0 400 400" className="dial-ui">
          <g aria-hidden="true">
            <circle cx={C} cy={C} r={RING} className="dial-track" />
            {Array.from({ length: 24 }, (_, k) => { const [a, b] = at(k, RING - 13), [c, d] = at(k, RING - (k % 6 ? 17 : 23)); return <line key={k} x1={a.toFixed(2)} y1={b.toFixed(2)} x2={c.toFixed(2)} y2={d.toFixed(2)} />; })}
            <path ref={path} d={arc(VENUES[7].open, VENUES[7].close - 0.01)} className="dial-arc" />
          </g>
          <g className="knob" role="slider" tabIndex={0} aria-label="Time of day in Bali" aria-valuemin={0} aria-valuemax={23.75} aria-valuenow={h} aria-valuetext={`${hm(h)}, ${count} of ${VENUES.length} open`} onPointerDown={drag} onPointerMove={drag} onKeyDown={key} transform={`translate(${kx.toFixed(2)} ${ky.toFixed(2)})`}>
            <circle r={34} fill="transparent" /><circle r={13} className="knob-dot" />
          </g>
        </svg>
      </div>
      <div className="copy">
        <p className="open-count"><b>{count}</b> of {VENUES.length} open</p>
        <ul className="venues">
          {VENUES.map((x, k) => {
            const o = open(x, h);
            return <li key={x.name}><button aria-pressed={k === i} data-open={o} onClick={() => setI(k)}><span>{x.name}</span><em>{o ? `to ${hm(x.close)}` : `from ${hm(x.open)}`}</em></button></li>;
          })}
        </ul>
      </div>
    </section>
  );
}
