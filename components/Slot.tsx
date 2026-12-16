'use client';
import { useEffect, useRef } from 'react';
import { ASPECT, FOCUS, place, slots, type Shape } from '@/lib/stage';

type P = { id: string; shape: Shape; img: string; alt: string; grow?: number; all?: string[]; tint?: number; className?: string; eager?: boolean };
/** A resting place for the travelling picture. Without WebGL, or with reduced motion, it shows the photo masked to the same outline. */
export default function Slot({ id, shape, img, alt, grow = 1, all = [], tint = 0, className = '', eager }: P) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { place(id, ref.current!, { shape, img }, grow, all, tint); }, [id, shape, img, grow]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { slots.delete(id); }, [id]);
  const f = FOCUS[img];
  const mask = shape === 'shore' || shape === 'tide' ? undefined : { maskImage: `url(/shape/${shape}.svg)`, WebkitMaskImage: `url(/shape/${shape}.svg)`, maskSize: ASPECT[shape] ? 'contain' : '100% 100%', WebkitMaskSize: ASPECT[shape] ? 'contain' : '100% 100%' };
  return (
    <div ref={ref} className={`slot ${className}`} data-shape={shape}>
      <picture>
        {img === 'hero' && <source media="(max-width: 820px)" srcSet="/img/hero-sm.webp" />}
        <img src={`/img/${img}.webp`} width={1280} height={853} alt={alt} loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined}
          style={{ ...mask, objectPosition: f ? `${f[0] * 100}% ${f[1] * 100}%` : undefined }} />
      </picture>
    </div>
  );
}
