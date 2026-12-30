/** The slanted "In progress" ribbon on unfinished projects. */
export default function Ribbon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 164 66" aria-label="In progress" role="img">
      <g transform="rotate(-13 82 33)">
        <path d="M3 18H161L150 33L161 48H3L14 33Z" fill="#f2b84b" stroke="#22161a" strokeWidth="3.4" strokeLinejoin="round" />
        <path d="M8 21.4H155" stroke="#ffdc8c" strokeWidth="3" strokeLinecap="round" />
        <path d="M9 44.6H155" stroke="#cf8f2c" strokeWidth="3.4" strokeLinecap="round" />
        <text x="82" y="39.6" textAnchor="middle" fontFamily="var(--font-body)" fontWeight="700" fontSize="19.5" fill="#33191a">
          In progress
        </text>
      </g>
    </svg>
  );
}
