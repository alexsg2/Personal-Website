import type { ReactNode } from 'react';
import Picture from '@/components/desk/Picture';
import cupDay from './art/cup-day.webp';
import cupNight from './art/cup-night.webp';
import curtainLeftDay from './art/curtain-left-day.webp';
import curtainLeftNight from './art/curtain-left-night.webp';
import curtainRightDay from './art/curtain-right-day.webp';
import curtainRightNight from './art/curtain-right-night.webp';
import plantDay from './art/plant-day.webp';
import plantNight from './art/plant-night.webp';
import roomDay from './art/room-day.webp';
import roomNight from './art/room-night.webp';
import steam from './art/steam.webp';

const ROOM = {
  day: { room: roomDay, curtainLeft: curtainLeftDay, curtainRight: curtainRightDay, plant: plantDay, cup: cupDay },
  night: { room: roomNight, curtainLeft: curtainLeftNight, curtainRight: curtainRightNight, plant: plantNight, cup: cupNight },
};

interface RoomProps {
  day: boolean;
  /** What is seen through the glass. */
  window: ReactNode;
  /** The things on the desk. */
  children: ReactNode;
}

/** The room, drawn from the back to the front. Nothing in it moves on its own. */
export default function Room({ day, window, children }: RoomProps) {
  const art = day ? ROOM.day : ROOM.night;
  return (
    <>
      <Picture
        src={art.room}
        className="pointer-events-none absolute"
        style={{ left: 0, top: 0, width: 1440, height: 900 }}
        alt="An illustrated desk seen from the chair: a laptop in the middle of a green desk mat, a curtained window onto a hillside town, a lamp, a wall board with travel photos and a coffee and a small box of business cards on the left, bookshelves, a pencil cup and a handheld console on the right and a nameplate reading Alex Georgiev"
      />
      {window}
      <Picture src={art.curtainLeft} className="pointer-events-none absolute" style={{ left: 263, top: 0, width: 217.5, height: 416 }} />
      <Picture src={art.curtainRight} className="pointer-events-none absolute" style={{ left: 958, top: 0, width: 218.5, height: 416 }} />
      <Picture src={art.plant} className="pointer-events-none absolute" style={{ left: 1149, top: 91, width: 191.5, height: 234.5 }} />
      <Picture src={art.cup} className="pointer-events-none absolute" style={{ left: 952, top: 384, width: 96, height: 164 }} />
      {children}
      <Picture src={steam} className="pointer-events-none absolute opacity-50" style={{ left: 348, top: 472, width: 46, height: 87 }} />
      <Picture src={steam} className="pointer-events-none absolute opacity-50" style={{ left: 366, top: 459, width: 50, height: 97 }} />
    </>
  );
}

export { roomDay, roomNight };
