import Header from '@/components/Header';
import Stage from '@/components/Stage';
import Slot from '@/components/Slot';
import Booking from '@/components/Booking';
import Crest from '@/components/Crest';
import Rooms from '@/components/Rooms';
import Dining from '@/components/Dining';
import Spa from '@/components/Spa';
import Events from '@/components/Events';
import Resort from '@/components/Resort';
import Offers from '@/components/Offers';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <svg className="vh" aria-hidden="true"><filter id="goo"><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 14 -4.5" /></filter></svg>
      <Header />
      <main id="main" tabIndex={-1}>
        <section id="top" className="sec hero" aria-labelledby="h-top">
          <div className="copy">
            <h1 id="h-top">Where nature awaits</h1>
            <p className="lede">Lagoon pools, palm gardens, white sand. Nusa&nbsp;Dua,&nbsp;Bali.</p>
            <Booking />
          </div>
          <Slot id="top" shape="shore" img="hero" eager alt="Merusaka’s lagoon pools curving through palm gardens toward Mengiat Beach and the Indian Ocean" />
        </section>

        <section id="story" className="sec story" aria-labelledby="h-story">
          <Crest />
          <div className="copy">
            <h2 id="h-story">A palace in the forest</h2>
            <p className="lede"><b>Meru</b>, the sacred mountain. <b>Saka</b>, the forest around it.</p>
            <ol className="years">
              <li><b>1985</b><span>Opened</span></li>
              <li><b>2014</b><span>Rebuilt</span></li>
              <li><b>2021</b><span>Renamed</span></li>
            </ol>
            <p><a className="link" href="https://merusaka.com/merusaka-nusa-dua-history/" target="_blank" rel="noopener">Our history</a></p>
          </div>
        </section>

        <Rooms />
        <Dining />
        <Spa />
        <Events />
        <Resort />
        <Offers />
        <Contact />
      </main>
      <Footer />
      {/* after the sections, so their slots are registered first */}
      <Stage />
    </>
  );
}
