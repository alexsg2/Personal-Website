/** A plane blinks across the night sky. */
export default function Plane() {
  return (
    <g className="animate-pl">
      <path d="M-16 0H-150" stroke="#dfe5fa" strokeWidth="2.2" strokeLinecap="round" opacity=".24" />
      <path d="M-15 -1L-19 -8H-15L-10 -2.6H9Q16 -2 17 .8Q14 3.2 8 3H-11Q-15 2.4 -15 -1Z" fill="#c8cfe8" stroke="#1d1216" strokeWidth="1.2" />
      <path d="M2 1L-6 9H-2L8 1.6Z" fill="#8f9ac4" stroke="#1d1216" strokeWidth="1" />
      <path d="M-7 -.4H9" stroke="#ffd98a" strokeWidth="1.6" strokeDasharray="1.6 2" />
      <circle className="animate-bl1" cx="-4" cy="9" r="2.1" fill="#ff5a4a" />
      <circle className="animate-bl2" cx="-17.6" cy="-8" r="1.7" fill="#fff" />
    </g>
  );
}
