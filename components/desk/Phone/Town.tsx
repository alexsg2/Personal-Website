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
import skyMask from './art/sky-mask.png';
import fall from './art/town-fall.webp';
import night from './art/town-night.webp';
import rainNight from './art/town-rain.webp';
import snowNight from './art/town-snow.webp';
import snowday from './art/town-snowday.webp';
import spring from './art/town-spring.webp';
import summer from './art/town-summer.webp';
import sunset from './art/town-sunset.webp';
import Bay from './scenery/Bay';
import ClearNightSky from './scenery/ClearNightSky';

export const TOWNS: Record<Mood, StaticImageData> = {
  night,
  aurora: night,
  rain: rainNight,
  snow: snowNight,
  sunset,
  spring,
  summer,
  fall,
  snowday,
};

const FULL = { left: 0, top: 0, width: 390, height: 960 } as const;
/** Rain and snow reach past the edges, so they can move without a gap. */
const WEATHER = 'absolute -inset-x-[90px] -top-[230px] bottom-0 bg-[length:230px_230px] [will-change:transform]';
const FADED_SKY = '[mask-image:linear-gradient(rgba(0,0,0,.42)_510px,#000_630px)]';
/** Keeps the sky's drawings behind the town. */
const SKY: CSSProperties = {
  maskImage: `url(${skyMask.src})`,
  WebkitMaskImage: `url(${skyMask.src})`,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
};
/** Places the drawings, which are made for the computer's window, on the tall picture. */
const TO_TALL_PICTURE = 'scale(1.62) translate(-610.63 229.79)';

/** The town, its weather and whatever is passing by. The ledge animals are drawn with the desk. */
export default function Town({ mood, visitor }: { mood: Mood; visitor: Visitor | null }) {
  return (
    <>
      <Picture key={TOWNS[mood].src} src={TOWNS[mood]} className="pointer-events-none absolute animate-fade-in" style={FULL} />

      <div className="pointer-events-none absolute overflow-hidden" style={{ ...FULL, ...SKY }}>
        {mood === 'aurora' && (
          <div className="animate-fade-in">
            {[aurora1, aurora2, aurora3].map((src) => (
              <Picture key={src.src} src={src} className="absolute opacity-80" style={{ left: -357, top: 178, width: 1134, height: 535 }} />
            ))}
          </div>
        )}
        <svg className="pointer-events-none absolute" style={FULL} viewBox="0 0 390 960">
          <SkyColors />
          <g transform={TO_TALL_PICTURE}>
            {isStarry(mood) && <ClearNightSky />}
            <Clouds
              mood={mood}
              clouds={[
                [660, 104, 120, 9],
                [760, 60, 150, 11],
              ]}
            />
            <Bay />
            <PassingBy place="behind" visitor={visitor} />
          </g>
        </svg>
      </div>

      <svg className="pointer-events-none absolute" style={FULL} viewBox="0 0 390 960">
        <g transform={TO_TALL_PICTURE}>
          <ClockTower />
          {/* The kite's string starts off to the side, so it is moved into view. */}
          <g transform={visitor === 'kite' ? 'translate(160 0)' : undefined}>
            <PassingBy place="front" visitor={visitor} />
          </g>
        </g>
      </svg>

      {mood === 'rain' && (
        <div className={`absolute inset-0 animate-fade-in overflow-hidden ${FADED_SKY}`} style={{ opacity: 0.8 }}>
          <div className={`${WEATHER} animate-rain-phone`} style={{ backgroundImage: `url(${rain.src})` }} />
        </div>
      )}
      {isSnowy(mood) && (
        <div className={`absolute inset-0 animate-fade-in overflow-hidden ${FADED_SKY}`}>
          <div className={`${WEATHER} animate-snow-far-phone`} style={{ backgroundImage: `url(${snowFar.src})` }} />
          <div className={`${WEATHER} animate-snow-near-phone`} style={{ backgroundImage: `url(${snowNear.src})` }} />
        </div>
      )}
    </>
  );
}
