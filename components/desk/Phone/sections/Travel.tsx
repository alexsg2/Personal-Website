import { useState } from 'react';
import Picture from '@/components/desk/Picture';
import { TRIP_PHOTOS } from '@/components/desk/tripPhotos';
import WorldMap from '@/components/desk/WorldMap';
import { travel } from '@/info/desk';
import { cn } from '@/lib/utils';

/** Where I've been, as a part of About me. */
export default function Travel() {
  const [selected, setSelected] = useState(0);
  const place = travel.places[selected];
  return (
    <div className="mt-10">
      <h3 className="mb-4 font-heading text-[28px]/[1.2] font-bold">Travel</h3>
      <div className="grid items-start gap-[18px] sm:grid-cols-[3fr_2fr] sm:gap-8 md:gap-10">
        <WorldMap selected={selected} onSelect={setSelected} small />
        <div className="relative rounded border-[2.5px] border-[var(--outline)] bg-photo px-3 pb-[18px] pt-3 text-[#3f2f28]" aria-live="polite">
          <Picture src={TRIP_PHOTOS[place.photo]} className="mb-3 w-full border-2 border-ink" />
          <h4 className="font-hand text-[26px]/[1.2] font-bold text-rust">{place.name}</h4>
          <em className="text-[15px]/[1.4] font-bold not-italic text-[#75604f]">{place.when}</em>
          <p>{place.note}</p>
        </div>
      </div>
      <ol className="mb-[22px] mt-[18px] flex flex-wrap gap-2.5">
        {travel.places.map(({ name }, index) => (
          <li key={name}>
            <button
              type="button"
              className={cn(
                'h-11 rounded-xl border-2 px-[15px] text-[16px]/[40px] font-bold',
                index === selected ? 'border-[var(--outline)] bg-[var(--accent)] text-[var(--on-accent)]' : 'border-[var(--border)]',
              )}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
            >
              {name}
            </button>
          </li>
        ))}
      </ol>
      <p>
        <b>Next trip</b> {travel.next}
      </p>
    </div>
  );
}
