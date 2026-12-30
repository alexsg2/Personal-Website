import { isDay } from './moods';
import type { Mood } from './moods';

interface CloudsProps {
  mood: Mood;
  /** Each cloud as [center x, center y, half width, half height]. */
  clouds: [number, number, number, number][];
}

/** Soft clouds by day and at sunset. They stay still. */
export default function Clouds({ mood, clouds }: CloudsProps) {
  if (!isDay(mood) && mood !== 'sunset') return null;
  return (
    <g className="animate-fade-in">
      {clouds.map(([cx, cy, rx, ry]) => (
        <ellipse
          key={cx}
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill={mood === 'sunset' ? 'url(#glow-sunset)' : 'url(#glow-day)'}
          opacity={mood === 'sunset' ? 0.22 : 0.42}
        />
      ))}
    </g>
  );
}
