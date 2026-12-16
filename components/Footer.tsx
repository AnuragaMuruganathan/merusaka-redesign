'use client';
import { useEffect, useState, type CSSProperties } from 'react';
import { DESKS, PAGES, SITE, wa } from '@/lib/data';
import { WORD, WORD_BOX } from '@/lib/wordmark';
import MorphText from './MorphText';
import Slot from './Slot';

const bali = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Makassar', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const part = (h: number) => (h < 4 || h >= 18 ? 'evening' : h < 12 ? 'morning' : 'afternoon');

export default function Footer() {
  const [time, setTime] = useState('');
  const [img, setImg] = useState('dawn');
  useEffect(() => {
    let id = 0;
    const tell = () => { setTime(bali.format(new Date())); id = window.setTimeout(tell, 60050 - (Date.now() % 60000)); };
    tell();
    return () => clearTimeout(id);
  }, []);
  const rest = () => setImg('dawn');

  return (
    <footer id="footer" className="sec foot" aria-labelledby="h-footer">
      <div className="foot-top">
        <div className="hello">
          <h2 id="h-footer">Good <MorphText text={time ? part(+time.slice(0, 2)) : 'day'} /><br />from Nusa&nbsp;Dua</h2>
          <p className="lede">{time && <>It’s <time className="num"><MorphText text={time} /></time> here. </>}<a className="link" href={wa(DESKS[0].wa)} target="_blank" rel="noopener">Message us</a></p>
          <small>© 2026 Merusaka Nusa Dua</small>
        </div>
        <nav aria-label="More from Merusaka">
          <ul className="pages" onPointerLeave={rest} onBlur={rest}>
            {PAGES.map((p) => (
              <li key={p.name}><a href={SITE + p.href} target="_blank" rel="noopener" onFocus={() => setImg(p.img)} onPointerEnter={(e) => e.pointerType === 'mouse' && setImg(p.img)}>{p.name}</a></li>
            ))}
          </ul>
        </nav>
        <ul className="end">
          <li><a className="link" href="https://www.instagram.com/merusaka.nusadua/" target="_blank" rel="noopener">Instagram</a></li>
          <li><a className="link" href="https://www.facebook.com/merusaka.nusaduabali" target="_blank" rel="noopener">Facebook</a></li>
          <li><a className="link" href="#top">Back to the shore</a></li>
        </ul>
      </div>
      <svg className="word" viewBox={WORD_BOX} role="img" aria-label="Merusaka">
        {/* the K is drawn in two pieces, which rise together */}
        {WORD.map((d, i) => <path key={i} d={d} fillRule="evenodd" style={{ '--i': i > 6 ? i - 1 : i } as CSSProperties} />)}
      </svg>
      <Slot id="footer" shape="tide" img={img} all={PAGES.map((p) => p.img)} alt="Morning light over Merusaka’s gardens and pools, with the Indian Ocean beyond the palms" />
    </footer>
  );
}
