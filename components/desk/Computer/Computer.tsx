'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Picture from '@/components/desk/Picture';
import CardBoxLabel from '@/components/desk/CardBoxLabel';
import HandheldScreen from '@/components/desk/HandheldScreen';
import headshot from '@/components/desk/art/headshot.webp';
import { isDay, useClock, useVisitor } from '@/components/desk/outside';
import { deskProjects, games, travel } from '@/info/desk';
import type { GameId, ProjectId } from '@/info/desk';
import { cn } from '@/lib/utils';
import boardDay from './art/board-day.webp';
import boardNight from './art/board-night.webp';
import cardsDay from './art/cards-day.webp';
import cardsNight from './art/cards-night.webp';
import handheldDay from './art/handheld-day.webp';
import handheldNight from './art/handheld-night.webp';
import laptopDay from './art/laptop-day.webp';
import laptopNight from './art/laptop-night.webp';
import noteDay from './art/note-day.webp';
import noteNight from './art/note-night.webp';
import popupBoard from './art/popup-board.webp';
import popupHandheld from './art/popup-handheld.webp';
import popupLaptop from './art/popup-laptop.webp';
import popupNote from './art/popup-note.webp';
import DeskObject from './DeskObject';
import type { PopupName } from './Popup';
import CardPopup from './popups/CardPopup';
import GamesPopup from './popups/GamesPopup';
import NewestPopup from './popups/NewestPopup';
import ProjectsPopup from './popups/ProjectsPopup';
import TravelPopup from './popups/TravelPopup';
import Room, { roomDay, roomNight } from './Room';
import LaptopScreen from './scenery/LaptopScreen';
import { usePreload } from './usePreload';
import { useStageFit } from './useStageFit';
import Window from './Window';

const POPUP_ART = [popupLaptop, popupNote, popupHandheld, ...(travel.shown ? [popupBoard] : []), headshot];

/** The scene leans in toward whatever is open. */
const ZOOMS: Record<PopupName, string> = {
  laptop: 'origin-[722px_567px]',
  board: 'origin-[180px_226px]',
  note: 'origin-[861px_426px]',
  card: 'origin-[394px_741px]',
  handheld: 'origin-[1066px_705px]',
};

const SCREEN = 'pointer-events-none absolute overflow-hidden';
const SHADOW = '[text-shadow:0_1px_3px_rgba(20,8,10,.95),0_0_9px_rgba(20,8,10,.75)]';
const NAV_LINK = cn(
  'relative whitespace-nowrap px-[13px] text-[15px]/[44px] font-medium text-[#f1e3c8] hover:text-white',
  "after:absolute after:inset-x-[13px] after:bottom-[9px] after:h-0.5 after:scale-x-0 after:rounded-sm after:bg-[#f0b26a] after:transition-transform after:duration-200 after:content-[''] hover:after:scale-x-100",
  SHADOW,
);

/** The desk on a computer: a picture of a room where each object opens a section. */
export default function Computer() {
  const [open, setOpen] = useState<PopupName | null>(null);
  const [hasOpened, setHasOpened] = useState(false);
  const [project, setProject] = useState(deskProjects[0].id);
  const [game, setGame] = useState(0);
  const opener = useRef<Element | null>(null);

  const { now, mood, hands } = useClock();
  const { visitor, paused } = useVisitor(mood, open !== null);
  const { stage, popup, hint, cropped, fills } = useStageFit();
  usePreload(POPUP_ART);
  const day = isDay(mood);

  // Give focus back to whatever opened the pop-up. The pop-up takes it when it opens.
  useEffect(() => {
    if (open || !(opener.current instanceof HTMLElement)) return;
    opener.current.focus({ preventScroll: true });
    opener.current = null;
  }, [open]);

  const show = (name: PopupName) => {
    if (!open) opener.current = document.activeElement;
    setOpen(name);
    setHasOpened(true);
  };
  const close = () => setOpen(null);
  /** Projects are on the laptop and games are on the handheld. */
  const showWork = (id: ProjectId | GameId) => {
    const gameIndex = games.findIndex((item) => item.id === id);
    if (gameIndex >= 0) setGame(gameIndex);
    else setProject(id as ProjectId);
    show(gameIndex >= 0 ? 'handheld' : 'laptop');
  };
  const selectGame = (index: number) => setGame(Math.min(games.length - 1, Math.max(0, index)));
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') close();
    if (open === 'handheld' && event.key === 'ArrowRight') selectGame(game + 1);
    if (open === 'handheld' && event.key === 'ArrowLeft') selectGame(game - 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="fixed inset-0 overflow-hidden bg-[#1b1416] font-body text-[17px]/[1.5] font-medium text-[#3f2f28] motion-reduce:[&_*]:!animate-none motion-reduce:[&_*]:!transition-none"
        style={hands}
      >
        {/* Fills the edges of the window when its shape does not match the picture. */}
        {!fills && (
          <Picture src={day ? roomDay : roomNight} className="absolute -inset-10 size-[calc(100%+80px)] object-fill blur-[22px] brightness-[.8]" />
        )}

        {/* Everything in here is laid out on a 1440 by 900 picture. */}
        <main
          className="group/stage absolute left-0 top-0 h-[900px] w-[1440px] origin-top-left overflow-hidden shadow-[0_0_44px_rgba(24,12,8,.6)]"
          data-cropped={cropped}
          style={stage}
          inert={open !== null}
        >
          <div
            className={cn(
              'absolute inset-0 isolate transition-transform duration-[600ms] ease-[cubic-bezier(.22,.8,.3,1)]',
              paused && '[&_*]:![animation-play-state:paused]',
              open && ['scale-[1.14]', ZOOMS[open]],
            )}
          >
            <Room day={day} window={<Window mood={mood} visitor={visitor} />}>
              <DeskObject
                label="Open Projects"
                tip="Projects"
                art={{ day: laptopDay, night: laptopNight }}
                day={day}
                box={[548.5, 396, 346, 342.5]}
                onOpen={() => show('laptop')}
              >
                <svg aria-hidden="true" className={cn(SCREEN, '[contain:strict] [will-change:transform]')} viewBox="610 480 249 81" style={{ left: 61.5, top: 84, width: 249, height: 81 }}>
                  <LaptopScreen />
                </svg>
              </DeskObject>
              <DeskObject
                label="Open About me and contact"
                tip="About me and contact"
                art={{ day: cardsDay, night: cardsNight }}
                day={day}
                box={[312, 678, 164, 126]}
                lowest
                onOpen={() => show('card')}
              >
                <svg aria-hidden="true" className={SCREEN} viewBox="0 0 164 126" style={{ left: 0, top: 0, width: 164, height: 126 }}>
                  <CardBoxLabel day={day} />
                </svg>
              </DeskObject>
              {travel.shown && (
                <DeskObject
                  label="Open Travel"
                  tip="Travel"
                  art={{ day: boardDay, night: boardNight }}
                  day={day}
                  box={[0, 87.5, 361, 276.5]}
                  onOpen={() => show('board')}
                />
              )}
              <DeskObject
                label="Open Newest"
                tip="Newest"
                art={{ day: noteDay, night: noteNight }}
                day={day}
                box={[828, 396, 66.5, 60]}
                onOpen={() => show('note')}
              />
              <DeskObject
                label="Open Games"
                tip="Games"
                art={{ day: handheldDay, night: handheldNight }}
                day={day}
                box={[938, 632, 256.5, 145.5]}
                lowest
                onOpen={() => show('handheld')}
              >
                <svg aria-hidden="true" className={cn(SCREEN, '[contain:strict] [will-change:transform]')} viewBox="1123 680 149 116" style={{ left: 56, top: 15, width: 149, height: 116 }}>
                  <HandheldScreen now={now} transform="matrix(.353 .063 -.012 .34 1128.642 682.801)" />
                </svg>
              </DeskObject>
            </Room>
          </div>
        </main>

        {!hasOpened && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-[3px] text-center text-[14px]/[1.4] font-medium text-[#fbeed0] [text-shadow:0_1px_4px_#1b0e0a,0_0_10px_#1b0e0a]"
            style={hint}
          >
            Click anything on the desk
          </div>
        )}

        <header
          className={cn(
            'pointer-events-none absolute inset-x-0 top-0 z-[4] flex h-[92px] items-start justify-between px-[30px]',
            day
              ? 'bg-[linear-gradient(rgba(20,14,18,.42),rgba(20,14,18,.16)_50%,rgba(20,14,18,0))]'
              : 'bg-[linear-gradient(rgba(20,12,14,.60),rgba(20,12,14,.30)_48%,rgba(20,12,14,0))]',
          )}
          inert={open !== null}
        >
          <h1 className={cn('font-heading text-[20px]/[52px] font-bold tracking-[.2px] text-[#fdf1d8]', SHADOW)}>Alex Georgiev</h1>
          <nav className="pointer-events-auto flex h-[52px] items-center" aria-label="Main">
            <button type="button" className={NAV_LINK} onClick={() => show('card')}>
              About me
            </button>
            <button type="button" className={NAV_LINK} onClick={() => show('laptop')}>
              Projects
            </button>
            <button type="button" className={NAV_LINK} onClick={() => show('handheld')}>
              Games
            </button>
          </nav>
        </header>

        <AnimatePresence>
          {open && (
            <motion.div
              key="overlay"
              className="absolute inset-0 z-[5] flex items-center justify-center bg-[rgba(16,8,11,.76)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              onKeyDown={onKeyDown}
            >
              <button type="button" className="absolute inset-0 w-full cursor-default" aria-label="Close popup" tabIndex={-1} onClick={close} />
              <div className="flex shrink-0" style={popup}>
                {open === 'laptop' && <ProjectsPopup selected={project} onSelect={setProject} onClose={close} />}
                {open === 'note' && <NewestPopup onOpen={showWork} onClose={close} />}
                {open === 'handheld' && (
                  <GamesPopup
                    now={now}
                    selected={game}
                    onSelect={selectGame}
                    onOpenProjects={() => show('laptop')}
                    onOpenAbout={() => show('card')}
                    onClose={close}
                  />
                )}
                {open === 'board' && <TravelPopup onClose={close} />}
                {open === 'card' && <CardPopup onOpenTravel={travel.shown ? () => show('board') : undefined} onClose={close} />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
