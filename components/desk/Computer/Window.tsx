import type { CSSProperties } from 'react';
import type { StaticImageData } from 'next/image';
import Picture from '@/components/desk/Picture';
import { ClockTower, Clouds, PassingBy, SkyColors, isSnowy, isStarry } from '@/components/desk/outside';
import type { Mood, Visitor } from '@/components/desk/outside';
import aurora1 from '@/components/desk/art/aurora-1.webp';
import aurora2 from '@/components/desk/art/aurora-2.webp';
import aurora3 from '@/components/desk/art/aurora-3.webp';
import rain from '@/components/desk/art/rain.webp';
import snowFar from '@/components/desk/art/snow-far.webp';
import snowNear from '@/components/desk/art/snow-near.webp';
import glassFar from './art/glass-far.png';
import glassNear from './art/glass-near.png';
import fall from './art/view-fall.webp';
import rainNight from './art/view-rain.webp';
import snowNight from './art/view-snow.webp';
import snowday from './art/view-snowday.webp';
import spring from './art/view-spring.webp';
import summer from './art/view-summer.webp';
import sunset from './art/view-sunset.webp';
import AutumnBranch from './scenery/AutumnBranch';
import Bay from './scenery/Bay';
import BlossomBranch from './scenery/BlossomBranch';
import ClearNightSky from './scenery/ClearNightSky';
import LemonBranch from './scenery/LemonBranch';
import RainOnGlass from './scenery/RainOnGlass';
import SnowOnFrame from './scenery/SnowOnFrame';
import { cn } from '@/lib/utils';

/** The clear night view is part of the picture of the room, so it needs none here. */
const VIEWS: Partial<Record<Mood, StaticImageData>> = {
  rain: rainNight,
  snow: snowNight,
  sunset,
  spring,
  summer,
  fall,
  snowday,
};

/** A little of the sky's color on the walls. */
const ROOM_TINTS: Partial<Record<Mood, string>> = {
  rain: 'rgba(22,32,54,.26)',
  snow: 'rgba(140,168,240,.10)',
  sunset: 'rgba(255,112,66,.17)',
  aurora: 'rgba(80,220,180,.09)',
  fall: 'rgba(255,170,80,.08)',
  snowday: 'rgba(150,186,255,.10)',
};

const GLASS = 'pointer-events-none absolute left-[441px] top-0 h-[331px] w-[558px] overflow-hidden [contain:strict] [will-change:transform]';

/** Cuts the view to the shape of the panes. */
const panes = ({ src }: StaticImageData): CSSProperties => ({
  maskImage: `url(${src})`,
  WebkitMaskImage: `url(${src})`,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
});

const DRAWING = {
  className: 'absolute left-0 top-0',
  viewBox: '441 0 558 331',
  width: 558,
  height: 331,
} as const;

export default function Window({ mood, visitor }: { mood: Mood; visitor: Visitor | null }) {
  const view = VIEWS[mood];
  const tint = ROOM_TINTS[mood];

  return (
    <>
      {tint && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(ellipse 62% 74% at 50% 28%,${tint},transparent)` }}
        />
      )}
      {view && (
        <Picture key={mood} src={view} className="pointer-events-none absolute animate-fade-in" style={{ left: 442, top: 0, width: 556, height: 330 }} />
      )}

      {/* Behind the town */}
      <div aria-hidden="true" className={GLASS} style={panes(glassFar)}>
        {mood === 'aurora' && (
          <div className="animate-fade-in">
            {[aurora1, aurora2, aurora3].map((src) => (
              <Picture key={src.src} src={src} className="absolute" style={{ left: -41, top: -60, width: 700, height: 330 }} />
            ))}
          </div>
        )}
        <svg {...DRAWING}>
          <SkyColors />
          {isStarry(mood) && <ClearNightSky />}
          <Clouds
            mood={mood}
            clouds={[
              [560, 104, 120, 9],
              [760, 70, 150, 11],
              [900, 140, 110, 8],
            ]}
          />
          <Bay />
          <PassingBy place="behind" visitor={visitor} />
        </svg>
      </div>

      {/* In front of the town */}
      <div aria-hidden="true" className={GLASS} style={panes(glassNear)}>
        <svg {...DRAWING}>
          <ClockTower />
          {isSnowy(mood) && <SnowOnFrame />}
          <PassingBy place="front" visitor={visitor} />
          <PassingBy place="ledge" visitor={visitor} />
          {mood === 'rain' && <RainOnGlass />}
          {mood === 'spring' && <BlossomBranch />}
          {mood === 'summer' && <LemonBranch />}
          {mood === 'fall' && <AutumnBranch />}
        </svg>
        {mood === 'rain' && (
          <div className="animate-fade-in">
            <Falling src={rain} className="animate-rain-fast" opacity={0.8} />
          </div>
        )}
        {isSnowy(mood) && (
          <div className="animate-fade-in">
            <Falling src={snowFar} className="animate-snow-far" />
            <Falling src={snowNear} className="animate-snow-near" />
          </div>
        )}
      </div>
    </>
  );
}

function Falling({ src, className, opacity }: { src: StaticImageData; className: string; opacity?: number }) {
  return (
    <div className="absolute inset-0" style={{ opacity }}>
      <div
        className={cn('absolute -inset-x-[60px] -top-[200px] bottom-0 bg-[length:200px_200px]', className)}
        style={{ backgroundImage: `url(${src.src})` }}
      />
    </div>
  );
}
