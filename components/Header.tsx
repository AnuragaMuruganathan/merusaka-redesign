'use client';
import { useEffect, useRef, useState } from 'react';
import { BOOK, NAV } from '@/lib/data';

export default function Header() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-50% 0px -49% 0px' });
    document.querySelectorAll('section[id]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const d = dlg.current!;
    if (open && !d.open) d.showModal(); else if (!open && d.open) d.close();
  }, [open]);

  return (
    <header className="head">
      <a href="#top" className="logo" aria-label="Merusaka Nusa Dua, back to top">
        <img src="/img/logo-dark.webp" width={480} height={272} alt="Merusaka Nusa Dua" />
        <img src="/img/logo-white.webp" width={480} height={272} alt="" aria-hidden="true" />
      </a>
      <nav aria-label="Main" className="nav">
        {NAV.map(([id, l]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{l}</a>)}
      </nav>
      <a className="btn" href={BOOK} target="_blank" rel="noopener">Book Your Stay</a>
      <button className="burger" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>Menu</button>
      <dialog ref={dlg} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <div className="menu-top">
          <img src="/img/logo-white.webp" width={480} height={272} alt="Merusaka Nusa Dua" loading="lazy" />
          <button className="burger" onClick={() => setOpen(false)}>Close</button>
        </div>
        <nav aria-label="Mobile">
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
        <a className="btn" href={BOOK} target="_blank" rel="noopener">Book Your Stay</a>
      </dialog>
    </header>
  );
}
