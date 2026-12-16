'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { reduced } from '@/lib/stage';

/** Words that melt into the next word: both are blurred, and a threshold filter fuses the letters. */
export default function MorphText({ text }: { text: string }) {
  const [from, setFrom] = useState(text);
  const box = useRef<HTMLSpanElement>(null), a = useRef<HTMLSpanElement>(null), b = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (from === text) return;
    if (reduced() || !a.current) { setFrom(text); return; }
    const s = { k: 0 }, A = a.current, B = b.current!, X = box.current!;
    const big = parseFloat(getComputedStyle(X).fontSize) >= 20, r = big ? 0.13 : 0.1; // small type only softens, so it never smears
    const paint = () => {
      A.style.filter = `blur(${(s.k * r).toFixed(3)}em)`; A.style.opacity = String(1 - s.k ** 2);
      B.style.filter = `blur(${((1 - s.k) * r).toFixed(3)}em)`; B.style.opacity = String(1 - (1 - s.k) ** 2);
    };
    const clear = () => { X.style.filter = B.style.filter = B.style.opacity = ''; };
    if (big) X.style.filter = 'url(#goo)';
    paint();
    const tw = gsap.to(s, { k: 1, duration: big ? 0.75 : 0.45, ease: 'sine.inOut', onUpdate: paint, onComplete: () => { clear(); setFrom(text); } });
    return () => { tw.kill(); clear(); };
  }, [text, from]);
  return (
    <span className="mt" ref={box}>
      <span ref={b}>{text}</span>
      {from !== text && <span ref={a} aria-hidden="true">{from}</span>}
    </span>
  );
}
