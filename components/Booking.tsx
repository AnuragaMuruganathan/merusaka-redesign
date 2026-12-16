'use client';
import { useEffect, useRef, useState } from 'react';

/** Hands the arrival date to the hotel's own booking engine, in the MM-DD-YYYY form its links use. */
export default function Booking() {
  const ref = useRef<HTMLInputElement>(null);
  const [href, setHref] = useState('https://www.swiftbook.io/inst/#home?propertyId=2187');
  const sync = () => {
    const v = ref.current?.value;
    if (!v) return;
    const [y, m, d] = v.split('-');
    setHref(`https://www.swiftbook.io/inst/#/home?propertyId=2187&checkIn=${m}-${d}-${y}`);
  };
  useEffect(() => {
    const i = ref.current!;
    const bali = (add: number) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Makassar' }).format(Date.now() + add * 864e5);
    i.min = bali(0);
    if (!i.value) i.value = bali(1);
    sync();
  }, []);
  return (
    <div className="booking">
      <label htmlFor="arrive">Arrival</label>
      <input ref={ref} id="arrive" name="arrive" type="date" autoComplete="off" onChange={sync} />
      <a className="btn" href={href} target="_blank" rel="noopener">Check Availability</a>
    </div>
  );
}
