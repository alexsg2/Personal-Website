import type { ReactNode } from 'react';
import headshot from './art/headshot.webp';
import spaceMiningFactory from './art/game-space-mining-factory.webp';

interface HandheldScreenProps {
  now: Date;
  /** Places the 400 by 250 screen on the drawing of the handheld. */
  transform: string;
}

/** The handheld's home screen, small, on the desk. The pop-up shows the full one. */
export default function HandheldScreen({ now, transform }: HandheldScreenProps) {
  const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`;
  return (
    <g transform={transform}>
      <defs>
        <clipPath id="handheld-screen">
          <rect width="400" height="250" />
        </clipPath>
        <clipPath id="handheld-face">
          <circle cx="30" cy="28" r="14" />
        </clipPath>
        <clipPath id="handheld-game">
          <rect x="24" y="80" width="100" height="100" rx="8" />
        </clipPath>
      </defs>
      <g clipPath="url(#handheld-screen)">
        <rect width="400" height="250" fill="#252d6b" />
        <image href={headshot.src} x="14" y="10" width="32" height="38" preserveAspectRatio="xMidYMin slice" clipPath="url(#handheld-face)" />
        <circle cx="30" cy="28" r="14" fill="none" stroke="#f0b94a" strokeWidth="3" />
        <text x="336" y="35" textAnchor="end" fontFamily="var(--font-body), sans-serif" fontWeight="700" fontSize="20" fill="#e6e8fb">
          {time}
        </text>
        <rect x="348" y="20" width="30" height="16" rx="4" fill="none" stroke="#e6e8fb" strokeWidth="2.6" />
        <rect x="352" y="24" width="18" height="8" rx="1.6" fill="#8ed17f" />

        <text x="22" y="69" fontFamily="var(--font-heading), serif" fontWeight="700" fontSize="19" fill="#ffd06c">
          Space Mining Factory
        </text>
        <image href={spaceMiningFactory.src} x="24" y="80" width="100" height="100" clipPath="url(#handheld-game)" />
        <rect x="21" y="77" width="106" height="106" rx="11" fill="none" stroke="#f0b94a" strokeWidth="5" />

        <Tile x={140} color="#3f9d94">
          <path d="M-26 14Q-30 -16 -14 -16H14Q30 -16 26 14Q22 22 12 8H-12Q-22 22 -26 14Z" fill="#fffaf0" />
          <path d="M-14 -9V3M-20 -3H-8" stroke="#3f9d94" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="10" cy="-1" r="3.4" fill="#d4543f" />
          <circle cx="18" cy="-7" r="3.4" fill="#f0b94a" />
        </Tile>
        <Tile x={252} color="#d9674b">
          <path d="M0 -28L8 -9L28 -8L12 5L18 25L0 14L-18 25L-12 5L-28 -8L-8 -9Z" fill="#ffd87e" />
        </Tile>
        <Tile x={364} color="#7a68c4">
          <path d="M-18 -26H18V26L0 12L-18 26Z" fill="#fffaf0" />
        </Tile>

        {['#f0b94a', '#8fb4ff', '#8ed17f', '#f07a6a'].map((color, index) => (
          <g key={color} transform={`translate(${128 + index * 48} 216)`}>
            <circle r="17" fill="#39438a" />
            <circle r="7" fill="none" stroke={color} strokeWidth="4.4" />
          </g>
        ))}
      </g>
    </g>
  );
}

function Tile({ x, color, children }: { x: number; color: string; children: ReactNode }) {
  return (
    <g transform={`translate(${x} 80)`}>
      <rect width="100" height="100" rx="8" fill={color} />
      <g transform="translate(50 50)" strokeLinejoin="round">
        {children}
      </g>
    </g>
  );
}
