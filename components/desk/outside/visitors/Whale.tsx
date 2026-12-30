/** A whale tail rises from the bay. */
export default function Whale() {
  return (
    <>
      <defs>
        <clipPath id="sea">
          <path d="M700 120H1000V211H700z" />
        </clipPath>
      </defs>
      <g clipPath="url(#sea)">
        <g className="animate-wh">
          <path d="M-3.4 26C-3.4 12 -4 6 -2.4 1C-9 1 -17 -3 -20 -11C-12 -13 -4 -10 0 -4C4 -10 12 -13 20 -11C17 -3 9 1 2.4 1C4 6 3.4 12 3.4 26Z" fill="#4a3566" stroke="#1d1216" strokeWidth="1.6" />
        </g>
      </g>
      <g className="animate-spl" fill="none" stroke="#fff0d6" strokeWidth="1.8" strokeLinecap="round">
        <path d="M865 211h16M897 211h16M877 207q3 -5 6 -7M901 207q-3 -5 -6 -7" />
      </g>
    </>
  );
}
