'use client';

import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { StaticImageData } from 'next/image';
import { ChevronDown, ChevronUp } from 'lucide-react';
import CardBoxLabel from '@/components/desk/CardBoxLabel';
import Credits from '@/components/desk/Credits';
import HandheldScreen from '@/components/desk/HandheldScreen';
import Picture from '@/components/desk/Picture';
import { PassingBy, isDay, useClock, useVisitor } from '@/components/desk/outside';
import { prefersReducedMotion } from '@/lib/reduced-motion';
import { cn } from '@/lib/utils';
import cardsDay from './art/cards-day.webp';
import cardsNight from './art/cards-night.webp';
import deskDay from './art/desk-day.webp';
import deskNight from './art/desk-night.webp';
import handheldDay from './art/handheld-day.webp';
import handheldNight from './art/handheld-night.webp';
import laptopDay from './art/laptop-day.webp';
import laptopNight from './art/laptop-night.webp';
import LaptopPage from './LaptopPage';
import AboutSection from './sections/AboutSection';
import GamesSection from './sections/GamesSection';
import ProjectsSection from './sections/ProjectsSection';
import Town, { TOWNS } from './Town';
import { useFit } from './useFit';
import { useTrip } from './useTrip';
import type { DeskThing } from './useTrip';

type Section = 'about' | 'projects' | 'games';

const MENU: { section: Section; label: string }[] = [
  { section: 'about', label: 'About me' },
  { section: 'projects', label: 'Projects' },
  { section: 'games', label: 'Games' },
];

/** Height of the menu, for telling when the page slides under it. */
const MENU_HEIGHT = 54;

const FULL = { left: 0, top: 0, width: 390, height: 960 } as const;

interface Thing {
  thing: DeskThing;
  section: Section;
  label: string;
  art: { day: StaticImageData; night: StaticImageData };
  box: CSSProperties;
}

const THINGS: Thing[] = [
  {
    thing: 'laptop',
    section: 'projects',
    label: 'Open Projects',
    art: { day: laptopDay, night: laptopNight },
    box: { left: 90.8, top: 524, width: 208.4, height: 206.8 },
  },
  {
    thing: 'cards',
    section: 'about',
    label: 'Open About me',
    art: { day: cardsDay, night: cardsNight },
    box: { left: 41, top: 801, width: 114.8, height: 88.2 },
  },
  {
    thing: 'handheld',
    section: 'games',
    label: 'Open Games',
    art: { day: handheldDay, night: handheldNight },
    box: { left: 202.8, top: 796.8, width: 177.6, height: 110 },
  },
];

/** Tapping a thing zooms the desk in on it, and the town behind it by less. */
const ZOOMS: Record<DeskThing, { room: string; view: string }> = {
  laptop: { room: 'origin-[195px_598px] scale-[2.3]', view: 'origin-[195px_465px] scale-150' },
  cards: { room: 'origin-[98px_845px] scale-[2.3]', view: 'origin-[98px_712px] scale-150' },
  handheld: { room: 'origin-[292px_852px] scale-[2.3]', view: 'origin-[292px_719px] scale-150' },
};
const MOVES = {
  in: 'transition-transform duration-500 ease-[cubic-bezier(.5,0,.75,.4)]',
  out: 'transition-transform duration-500 ease-[cubic-bezier(.2,.7,.3,1)]',
};

/** Holds a 390px wide picture and scales it to the screen. */
const PICTURE = 'absolute inset-0 origin-bottom scale-[var(--fit)]';
/** Fills the sides on screens much wider than a phone. */
const SURROUND = 'absolute -left-[30px] w-[calc(100%+60px)] object-fill blur-[18px]';
const PAUSED = '[&_*:not(.animate-fade-in)]:![animation-play-state:paused]';
const GLOW = '[text-shadow:0_0_16px_var(--sky-glow),0_0_5px_var(--sky-glow)]';

/** Lines the town up with the desk's window. */
const TOWN_BOTTOM = 'calc(var(--picture-h) - var(--picture-hero) + 291px - (786px - var(--picture-hero)) * .75)';

/** The desk on a phone: the first screen of one long page, with the town in its window. */
export default function Phone() {
  const screen = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLElement>(null);

  const [current, setCurrent] = useState<Section | null>(null);
  /** The desk has been scrolled away, so the sheet covers the town. */
  const [pastDesk, setPastDesk] = useState(false);

  const { trip, zoomInto, zoomOutOf } = useTrip();
  const { scale, fillsWidth } = useFit(screen);
  const { now, mood, hands } = useClock();
  const { visitor, paused } = useVisitor(mood, pastDesk);
  const day = isDay(mood);
  const desk = day ? deskDay : deskNight;

  const find = (id: string) => page.current?.querySelector<HTMLElement>(`#${id}`);

  const onScroll = () => {
    if (!page.current || !sheet.current) return;
    const y = page.current.scrollTop;
    const top = sheet.current.offsetTop;

    let section: Section | null = null;
    for (const id of ['about', 'projects', 'games'] as const) {
      if (top + (find(id)?.offsetTop ?? Infinity) <= y + 150) section = id;
    }
    // The last section can be too short to reach the top.
    if (y > top && y + page.current.clientHeight >= page.current.scrollHeight - 4) section = 'games';

    setCurrent(section);
    setPastDesk(y > top - MENU_HEIGHT);
  };

  const scrollTo = (y: number, jump = false) =>
    page.current?.scrollTo({ top: y, behavior: jump || prefersReducedMotion() ? 'auto' : 'smooth' });

  const goTo = (id: Section, jump = false) => {
    const section = find(id);
    if (!section || !page.current || !sheet.current) return;
    scrollTo(sheet.current.offsetTop + section.offsetTop + (id === 'about' ? 0 : 8), jump);
    section.querySelector('h2')?.focus({ preventScroll: true });
  };

  const backToDesk = () => {
    const thing = THINGS.find(({ section }) => section === current)?.thing ?? 'laptop';
    zoomOutOf(thing, () => scrollTo(0, true));
  };

  const move = trip.direction && MOVES[trip.direction];
  const zoom = trip.zoom && ZOOMS[trip.zoom];
  const style = {
    ...hands,
    '--fit': scale,
    '--h': '100dvh',
    '--hero': 'max(calc(var(--h) - 58px), calc(690px * var(--fit)))',
    '--picture-h': 'calc(var(--h) / var(--fit))',
    '--picture-hero': 'calc(var(--hero) / var(--fit))',
  } as CSSProperties;

  return (
    <div
      ref={screen}
      className="fixed inset-0 overflow-hidden bg-[var(--background)] font-body text-[17px]/[1.55] font-medium text-[var(--foreground)] motion-reduce:[&_*]:!animate-none motion-reduce:[&_*]:!transition-none"
      data-theme={day ? 'day' : mood === 'sunset' ? 'sunset' : 'night'}
      style={style}
    >
      <div ref={page} className="absolute inset-0 overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" onScroll={onScroll}>
        <div className="sticky top-0 -mb-[var(--h)] h-[var(--h)] overflow-hidden bg-[var(--sky-top)]" aria-hidden="true">
          {!fillsWidth && <Picture src={TOWNS[mood]} className={cn(SURROUND, '-bottom-[30px] h-[calc(var(--h)+60px)]')} />}
          <div className={PICTURE}>
            <div className={cn('absolute inset-0', move, zoom?.view)}>
              <div
                className={cn('absolute left-1/2 -ml-[195px] h-[960px] w-[390px] isolate', paused && PAUSED)}
                style={{ bottom: TOWN_BOTTOM }}
              >
                <Town mood={mood} visitor={visitor} />
              </div>
            </div>
          </div>
        </div>

        <section className="relative h-[var(--hero)] text-[var(--sky-text)] [clip-path:inset(0_0_-34px_0)]">
          {!fillsWidth && <Picture src={desk} className={cn(SURROUND, 'bottom-0 h-[calc(919px*var(--fit))]')} />}
          <div className={PICTURE}>
            <div className={cn('absolute -bottom-[41px] left-1/2 -ml-[195px] h-[960px] w-[390px]', move, zoom?.room)}>
              <div className={cn('absolute inset-0', paused && PAUSED)}>
                <svg className="pointer-events-none absolute" style={FULL} viewBox="0 0 390 960" aria-hidden="true">
                  <g transform="scale(1.62) translate(-610.63 -27.62)">
                    <g transform="translate(731 327) scale(.74) translate(-731 -327)">
                      <PassingBy place="ledge" visitor={visitor} />
                    </g>
                  </g>
                </svg>
              </div>
              <Picture
                src={desk}
                className="pointer-events-none absolute"
                style={FULL}
                alt="A desk in front of a window onto a hillside town, with a lamp and, on a green mat, a laptop, a box of business cards and a handheld console"
              />
              {THINGS.map(({ thing, section, label, art, box }) => (
                <button
                  key={thing}
                  type="button"
                  className="group absolute touch-manipulation [-webkit-tap-highlight-color:transparent] focus-visible:outline-none"
                  aria-label={label}
                  style={box}
                  onClick={() => zoomInto(thing, () => goTo(section, true))}
                >
                  <Picture
                    src={day ? art.day : art.night}
                    className={cn(
                      'absolute inset-0 size-full opacity-0 transition-opacity duration-[120ms] group-focus-visible:opacity-100 group-focus-visible:drop-shadow-tapped group-active:opacity-100 group-active:drop-shadow-tapped',
                      trip.zoom === thing && trip.direction === 'in' && 'opacity-100 drop-shadow-tapped',
                    )}
                  />
                  {thing === 'laptop' && <LaptopPage day={day} />}
                  {thing === 'cards' && (
                    <svg className="pointer-events-none absolute" style={{ left: 0, top: 0, width: 114.8, height: 88.2 }} viewBox="0 0 164 126" aria-hidden="true">
                      <CardBoxLabel day={day} short />
                    </svg>
                  )}
                  {thing === 'handheld' && (
                    <svg className="pointer-events-none absolute" style={{ left: 0, top: 0, width: 177.6, height: 110 }} viewBox="0 0 177.6 110" aria-hidden="true">
                      <HandheldScreen now={now} transform="matrix(.2455 .031 -.01 .2775 41.45 16.76)" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div
            className={cn(
              'pointer-events-none absolute inset-x-0 top-[70px] text-center transition-opacity duration-200 [@media(max-height:500px)]:top-[46px]',
              trip.zoom && 'opacity-0',
            )}
          >
            <h1 className={cn('font-heading text-[48px]/[1] font-bold tracking-[-.9px] [@media(max-height:500px)]:text-[24px]', GLOW)}>Alex Georgiev</h1>
            <p className={cn('mt-[5px] text-[19px]/[1.3] [@media(max-height:500px)]:mt-0 [@media(max-height:500px)]:text-[14px]', GLOW)}>Software engineer</p>
          </div>
        </section>

        <main ref={sheet} className="relative z-[1] block min-h-[var(--h)] rounded-t-[30px] border-t-[3px] border-[var(--outline)] bg-[var(--background)] px-6 pb-[88px] sm:px-8 md:px-12">
          <p className="absolute inset-x-0 top-[11px] text-center text-[15px]/[1.3] text-[var(--muted)]">
            Tap something on the desk
            <ChevronDown className="-mt-1 mx-auto h-6 w-8" strokeWidth={2.4} preserveAspectRatio="none" aria-hidden="true" />
          </p>
          <AboutSection />
          <ProjectsSection />
          <GamesSection />
          <footer className="mt-14 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t-2 border-[var(--border)] pt-4 text-[14px]/[1.5] text-[var(--muted)]">
            <span>Alex Georgiev, {now.getFullYear()}</span>
            <span>
              <Credits />
            </span>
          </footer>
        </main>
      </div>

      <nav className={cn(
          'absolute inset-x-0 top-0 z-[4] flex justify-between px-[5px] py-1 transition-colors duration-[250ms] sm:px-6 md:px-[38px] [--gap:clamp(4px,1.8vw,10px)]',
          "before:absolute before:inset-x-0 before:top-0 before:-z-[1] before:h-[86px] before:bg-[linear-gradient(rgba(20,14,22,.62),rgba(20,14,22,.3)_50%,rgba(20,14,22,0))] before:transition-opacity before:duration-[250ms] before:content-['']",
          pastDesk
            ? 'bg-[var(--background)] text-[var(--foreground)] shadow-[0_1px_0_var(--border)] before:opacity-0'
            : ['text-[#fbeed2] [text-shadow:0_1px_3px_rgba(20,8,10,.9),0_0_9px_rgba(20,8,10,.6)]', day && 'before:opacity-80'],
        )} aria-label="Main">
        {MENU.map(({ section, label }) => (
          <button
            key={section}
            type="button"
            className={cn(
              'relative h-12 whitespace-nowrap px-[var(--gap)] text-[clamp(14px,4.1vw,16px)]/[48px] font-bold',
              "after:absolute after:inset-x-[var(--gap)] after:bottom-2 after:h-[3px] after:rounded-sm after:bg-[var(--accent)] after:transition-transform after:duration-[250ms] after:content-['']",
              current !== section && 'after:scale-x-0',
            )}
            aria-current={current === section ? 'true' : undefined}
            onClick={() => goTo(section)}
          >
            {label}
          </button>
        ))}
      </nav>
      <button
        type="button"
        className={cn(
          'absolute bottom-4 left-1/2 z-[4] flex h-12 -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-3xl border-[2.5px] border-[var(--outline)] bg-[var(--accent)] pl-4 pr-[19px] text-[16px]/[1] font-bold text-[var(--on-accent)] shadow-[0_4px_14px_rgba(8,8,28,.4)] transition-[transform,visibility] duration-[280ms]',
          pastDesk && !trip.veil ? 'visible translate-y-0' : 'invisible translate-y-[90px]',
        )}
        onClick={backToDesk}
      >
        <ChevronUp className="-mx-1" size={23} strokeWidth={2.6} aria-hidden="true" />
        Back to the desk
      </button>
      <div className={cn('pointer-events-none absolute inset-0 z-[5] bg-[var(--background)] transition-opacity', trip.veil ? 'opacity-100 duration-200' : 'opacity-0 duration-[240ms]')} aria-hidden="true" />
    </div>
  );
}
