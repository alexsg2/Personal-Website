/** A ferry crosses the bay. */
export default function Ferry() {
  return (
    <g className="animate-fe">
      <path d="M-20 0H19L15 5.4H-17Z" fill="#7a2f38" stroke="#1d1216" strokeWidth="1" />
      <path d="M-15 0V-5.4H11V0Z" fill="#efe3cc" stroke="#1d1216" strokeWidth="1" />
      <path d="M-9 -5.4V-9.4H3V-5.4Z" fill="#efe3cc" stroke="#1d1216" strokeWidth="1" />
      <path d="M-12.6 -2.7H9M-7 -7.4H1.4" stroke="#ffb84a" strokeWidth="2" strokeDasharray="2.2 1.8" />
      <path d="M4.4 -5.4V-12H8V-5.4Z" fill="#d9583f" stroke="#1d1216" strokeWidth="1" />
      <g fill="#d6d9ea">
        <circle className="animate-fpf [transform-box:fill-box] origin-center" cx="6" cy="-15" r="2.6" />
        <circle className="animate-fpf [transform-box:fill-box] origin-center" style={{ animationDelay: '-1.3s' }} cx="6" cy="-15" r="2.6" />
      </g>
    </g>
  );
}
