/** A frog hops along the ledge. */
export default function Frog() {
  return (
    <g className="animate-fgx">
      <g className="animate-fgy">
        <g transform="scale(1.4)">
          <ellipse cx="-9" cy="-4.6" rx="7" ry="4.8" fill="#1d1216" stroke="#1d1216" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M-13 0C-16 -9 -8 -14 2 -13.4C11 -13 15 -6 13 0Z" fill="#1d1216" stroke="#1d1216" strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="2.6" cy="-14.6" r="4" fill="#1d1216" stroke="#1d1216" strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="9.4" cy="-13.4" r="4" fill="#1d1216" stroke="#1d1216" strokeWidth="2.3" strokeLinejoin="round" />
          <ellipse cx="-9" cy="-4.6" rx="7" ry="4.8" fill="#4f8a46" />
          <path d="M-13 0C-16 -9 -8 -14 2 -13.4C11 -13 15 -6 13 0Z" fill="#6fae58" />
          <circle cx="2.6" cy="-14.6" r="4" fill="#6fae58" />
          <circle cx="9.4" cy="-13.4" r="4" fill="#6fae58" />
          <path d="M-12 0C-10 -5 -5 -6 -2 -2L-3 0Z" fill="#4f8a46" />
          <g className="animate-crk" style={{ transformOrigin: '10px -3px' }}>
            <ellipse cx="10" cy="-3.4" rx="4.6" ry="3.8" fill="#e6ecb8" stroke="#1d1216" strokeWidth="1" />
          </g>
          <circle cx="2.8" cy="-14.8" r="2.5" fill="#f4f0c8" />
          <circle cx="9.6" cy="-13.6" r="2.5" fill="#f4f0c8" />
          <circle cx="3.4" cy="-14.8" r="1.4" fill="#1d1216" />
          <circle cx="10.2" cy="-13.6" r="1.4" fill="#1d1216" />
          <path d="M3 -7.4Q9 -5 14 -8" stroke="#1d1216" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <path d="M-6 0h6M5 0h6" stroke="#4f8a46" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}
