import type { CSSProperties } from 'react';
import { travel } from '@/info/desk';
import { cn } from '@/lib/utils';
import { CASPIAN_SEA, LAND } from './land';

const WIDTH = 680;
const HEIGHT = 350;

/** The map's edges, in degrees. */
const WEST = -171;
const EAST = 180;
const NORTH = 76;
const SOUTH = -56;

const mercator = (latitude: number) => Math.log(Math.tan(Math.PI / 4 + (latitude * Math.PI) / 360));

/** Where a latitude and longitude land on the map. */
function placeAt([latitude, longitude]: [number, number]): CSSProperties {
  const top = (mercator(NORTH) - mercator(latitude)) / (mercator(NORTH) - mercator(SOUTH));
  return { left: `${((longitude - WEST) / (EAST - WEST)) * 100}%`, top: `${top * 100}%` };
}

interface WorldMapProps {
  selected: number;
  onSelect: (index: number) => void;
  /** Smaller pins that are still easy to tap, and no label on home. */
  small?: boolean;
}

/** A paper map with a pin for every place in `travel`. */
export default function WorldMap({ selected, onSelect, small }: WorldMapProps) {
  return (
    <div className="relative border-[3px] border-ink">
      <svg className="w-full" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
        <rect width={WIDTH} height={HEIGHT} fill="#bfe0df" />
        <path d="M0 175H680M170 0V350M340 0V350M510 0V350" stroke="#a5cfd0" strokeWidth="1.6" strokeDasharray="7 7" />
        <path d={LAND} fill="#a9c27a" stroke="#26181a" strokeWidth="1.8" strokeLinejoin="round" />
        <path d={CASPIAN_SEA} fill="#bfe0df" stroke="#26181a" strokeWidth="1.4" />
        <path d="M226 0V350M453 0V350" stroke="#5a7f7c" strokeWidth="2" opacity=".16" />
      </svg>
      <span className="absolute" style={placeAt(travel.start.at)}>
        <i className="absolute -left-1.5 -top-1.5 size-3 rounded-full border-[2.5px] border-ink bg-gold" />
        {!small && (
          <b className="absolute -right-2 top-2.5 whitespace-nowrap rounded-[5px] border-[1.5px] border-ink bg-[#fffaf0] px-[7px] pt-px font-hand text-[14px]/[1.3] font-bold text-espresso">
            {travel.start.name}
          </b>
        )}
      </span>
      {travel.places.map(({ name, at }, index) => (
        <button
          key={name}
          type="button"
          className={cn(
            'absolute origin-bottom transition-transform duration-200 ease-[cubic-bezier(.3,1.6,.5,1)]',
            small
              ? "-ml-[10.5px] -mt-[27px] h-7 w-[21px] before:absolute before:-inset-x-[11px] before:-inset-y-2 before:content-['']"
              : '-ml-[15px] -mt-[39px] h-10 w-[30px]',
            index === selected ? 'z-[1] scale-[1.4]' : 'hover:scale-[1.18]',
          )}
          style={placeAt(at)}
          aria-label={`Show ${name}`}
          aria-pressed={index === selected}
          onClick={() => onSelect(index)}
        >
          <svg className="w-full drop-shadow-[0_2px_1px_rgba(38,24,26,.4)]" viewBox="0 0 30 40" aria-hidden="true">
            <path d="M15 38Q3 22 3 14A12 12 0 0 1 27 14Q27 22 15 38Z" fill={index === selected ? '#f0b94a' : '#d4543f'} stroke="#26181a" strokeWidth="2.6" strokeLinejoin="round" />
            <circle cx="15" cy="14" r="4.6" fill="#fffaf0" />
          </svg>
        </button>
      ))}
    </div>
  );
}
