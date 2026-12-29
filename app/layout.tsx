import type { Metadata } from 'next';
import { Inter, Oswald, Unbounded } from 'next/font/google';
import './globals.css';
import './dashboard-utilities.css';

const inter = Inter({ subsets: ['cyrillic', 'latin'], weight: ['400', '600', '700'], variable: '--inter' });
const oswald = Oswald({ subsets: ['cyrillic', 'latin'], weight: ['500', '700'], variable: '--oswald' });
const unbounded = Unbounded({ subsets: ['cyrillic', 'latin'], weight: '700', variable: '--unbounded' });

export const metadata: Metadata = {
  title: 'Кобако — маркетплейс фигурок',
  description: 'Кобако — макет маркетплейса коллекционных виниловых аниме-фигурок на русском, казахском и английском.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${oswald.variable} ${unbounded.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
