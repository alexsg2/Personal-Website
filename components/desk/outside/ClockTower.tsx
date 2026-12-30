/** The clock on the tower. Its hands follow --hour-hand and --minute-hand. */
export default function ClockTower() {
  return (
    <g transform="translate(654.15 195.76)">
      <circle r="5.5" fill="#fbf3dc" stroke="#2a1d2c" strokeWidth=".9" />
      <g className="[transform:rotate(var(--hour-hand,304deg))]">
        <path d="M0 .8V-2.6" stroke="#2a1d2c" strokeWidth="1.1" strokeLinecap="round" />
      </g>
      <g className="[transform:rotate(var(--minute-hand,48deg))]">
        <path d="M0 .8V-3.9" stroke="#2a1d2c" strokeWidth="0.8" strokeLinecap="round" />
      </g>
    </g>
  );
}
