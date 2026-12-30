interface CardBoxLabelProps {
  day: boolean;
  /** Leaves out the name, for when the box is too small to read both. */
  short?: boolean;
}

/** The writing on the box of cards, in the same 164 by 126 space as its picture. */
export default function CardBoxLabel({ day, short }: CardBoxLabelProps) {
  return (
    <g transform="translate(7 7) rotate(-8 75 56)">
      {!short && (
        <text x="25" y="36" fontFamily="var(--font-heading), serif" fontWeight="700" fontSize="13" fill={day ? '#33211c' : '#2a1a16'}>
          Alex Georgiev
        </text>
      )}
      <text
        x="25"
        y={short ? 50 : 56}
        fontFamily="var(--font-hand), cursive"
        fontWeight="700"
        fontSize={short ? 22 : 18}
        fill={day ? '#8a3527' : '#74291d'}
      >
        About me
      </text>
    </g>
  );
}
