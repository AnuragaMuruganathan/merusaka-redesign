import type { Metadata, Viewport } from 'next';
import { Figtree, Crimson_Text } from 'next/font/google';
import './globals.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-fig', display: 'swap' });
const crimson = Crimson_Text({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-crim', display: 'swap' });

export const metadata: Metadata = {
  // share images must come from wherever this copy of the site is hosted
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3217'),
  title: 'Merusaka Nusa Dua | Beachfront resort on Mengiat Beach, Bali',
  description: 'A 5-star beachfront resort in Nusa Dua, Bali: 455 rooms, suites and villas around layered lagoon pools, eight places to eat and drink, The Spa by Merusaka, and venues for weddings and events.',
  icons: { icon: '/icon.png' },
  openGraph: { title: 'Merusaka Nusa Dua', description: 'Where nature awaits. A beachfront resort on Mengiat Beach, Bali.', images: ['/img/hero.webp'], type: 'website' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f3f6f4' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${crimson.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
