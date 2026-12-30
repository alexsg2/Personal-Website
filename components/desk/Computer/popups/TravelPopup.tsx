import { useState } from 'react';
import { motion } from 'framer-motion';
import Picture from '@/components/desk/Picture';
import { TRIP_PHOTOS } from '@/components/desk/tripPhotos';
import WorldMap from '@/components/desk/WorldMap';
import { contact, travel } from '@/info/desk';
import { cn } from '@/lib/utils';
import skin from '../art/popup-board.webp';
import { handButton } from '../buttons';
import Popup from '../Popup';

interface TravelPopupProps {
  onClose: () => void;
}

/** Anything pinned to the board. */
const PINNED = 'absolute shadow-[0_1px_0_rgba(255,255,255,.35)_inset,0_12px_18px_rgba(50,22,8,.42)]';
const HEADING = 'font-hand font-bold text-rust';
const NOTE = cn(PINNED, 'h-44 w-[196px] px-[18px] pt-[26px]');

/** Where each photo hangs, and how straight. */
const PHOTOS = [
  'left-10 [rotate:-2.5deg]',
  'left-60 [rotate:1.6deg]',
  'left-[440px] [rotate:-1.2deg]',
  'left-[640px] [rotate:2.2deg]',
];

/** The board on the wall. A pin on the map and a photo below it both show the same place. */
export default function TravelPopup({ onClose }: TravelPopupProps) {
  const [selected, setSelected] = useState(0);
  const place = travel.places[selected];

  return (
    <Popup name="board" label="Travel" skin={skin} face={[47, 47, 1306, 756]} faceClass="text-[#5a2c22] shadow-[inset_0_9px_16px_rgba(50,22,8,.42),inset_9px_0_14px_rgba(50,22,8,.26)]" onClose={onClose}>
      <div className={cn(PINNED, 'left-[34px] top-[30px] h-[482px] w-[794px] -rotate-[.5deg] bg-[#fbf5e6] px-[26px] pt-[18px]')}>
        <Tack />
        <h2 className={cn(HEADING, 'mb-2.5 text-[38px]/[1.15]')}>Where I&apos;ve been</h2>
        <WorldMap selected={selected} onSelect={setSelected} />
      </div>

      <motion.div
        key={place.name}
        className={cn(PINNED, 'left-[862px] top-[34px] h-[474px] w-[408px] bg-photo px-5 pt-5')}
        aria-live="polite"
        initial={{ opacity: 0, y: 14, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 1.2 }}
        transition={{ duration: 0.3, ease: [0.3, 1.3, 0.5, 1] }}
      >
        <Tack />
        <Picture src={TRIP_PHOTOS[place.photo]} className="h-[276px] w-full border-[3px] border-ink object-cover" />
        <h3 className={cn(HEADING, 'mt-3 text-[32px]/[1.15]')}>{place.name}</h3>
        <small className="text-[16px]/[1.3] font-bold text-brick">{place.when}</small>
        <p className="mt-1 text-[18px]/[1.52] text-[#4d4038]">{place.note}</p>
      </motion.div>

      <ol>
        {travel.places.map(({ name, photo }, index) => (
          <li key={name}>
            <button
              type="button"
              className={cn(
                PINNED,
                'top-[550px] w-[182px] bg-photo px-2.5 pb-2 pt-2.5 text-center transition-transform duration-200 ease-[cubic-bezier(.3,1.6,.5,1)] hover:-translate-y-1.5',
                PHOTOS[index % PHOTOS.length],
                index === selected && 'outline outline-4 outline-gold',
              )}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
            >
              <Tack />
              <Picture src={TRIP_PHOTOS[photo]} className="w-full border-2 border-ink" />
              <b className="mt-[5px] block font-hand text-[17px]/[1.25] font-bold text-[#5a2c22]">{name}</b>
            </button>
          </li>
        ))}
      </ol>

      <div className={cn(NOTE, 'left-[858px] top-[548px] -rotate-[1.6deg] bg-[linear-gradient(#e3b840_0_14px,#f2cf58_14px)]')}>
        <Tack />
        <h3 className={cn(HEADING, 'text-[25px]/[1.15]')}>Next trip</h3>
        <p className="mt-1.5 font-hand text-[19px]/[1.35] font-normal">{travel.next}</p>
      </div>
      <div className={cn(NOTE, 'left-[1078px] top-[540px] rotate-[1.8deg] bg-[linear-gradient(#d98f6c_0_14px,#f0ab87_14px)]')}>
        <Tack />
        <h3 className={cn(HEADING, 'text-[25px]/[1.15]')}>Been somewhere great?</h3>
        <a className={cn(handButton, 'mt-1.5 inline-block whitespace-nowrap text-[17px]/[32px]')} href={contact.email}>
          Tell me about it
        </a>
      </div>
    </Popup>
  );
}

function Tack() {
  return (
    <i className="absolute -top-[9px] left-1/2 z-[1] -ml-[13px] size-[26px] rounded-full border-[2.5px] border-ink bg-[radial-gradient(circle_at_36%_32%,#ff9d86_0_13%,#d4543f_30%_62%,#a23a2b)] shadow-[5px_9px_6px_rgba(40,16,6,.45)]" />
  );
}
