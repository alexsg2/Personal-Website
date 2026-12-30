import type { Config } from 'tailwindcss';
import { animation, keyframes } from './components/desk/outside/animations';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
        sans: ['var(--font-sans)'],
        // The desk
        body: ['var(--font-body)'],
        heading: ['var(--font-heading)'],
        hand: ['var(--font-hand)'],
      },
      // The desk's paper, ink and paint
      colors: {
        ink: '#26181a',
        paper: '#fbf3e0',
        photo: '#fffdf6',
        cream: '#fff1cf',
        espresso: '#3a2822',
        rust: '#8a3527',
        brick: '#a24a31',
        pine: '#2f5a49',
        gold: '#f0b94a',
        peach: '#f0a468',
      },
      dropShadow: {
        lifted: ['0 0 2px #ffe0a0', '0 0 7px rgba(255,205,120,.75)', '0 12px 9px rgba(25,10,6,.45)'],
        tapped: ['0 0 2px #ffe0a0', '0 0 8px rgba(255,205,120,.85)'],
      },
      animation,
      keyframes,
    },
  },
  plugins: [],
};

export default config;
