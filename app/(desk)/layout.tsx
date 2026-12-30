import type { Metadata, Viewport } from 'next';
import { Kalam, Karla, Zilla_Slab } from 'next/font/google';
import './desk.css';

const karla = Karla({ weight: ['500', '700'], subsets: ['latin'], variable: '--font-karla' });
const zillaSlab = Zilla_Slab({ weight: '700', subsets: ['latin'], variable: '--font-zilla-slab' });
const kalam = Kalam({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-kalam' });

export const metadata: Metadata = {
  title: 'Alexander Georgiev',
  description: 'Personal website of Alex Georgiev — full stack software engineer.',
};

export const viewport: Viewport = {
  themeColor: '#1b1416',
};

/** The desk has a look of its own, so it shares no styles, menu or footer with the other pages. */
export default function DeskLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${karla.variable} ${zillaSlab.variable} ${kalam.variable}`}>
      <body>{children}</body>
    </html>
  );
}
