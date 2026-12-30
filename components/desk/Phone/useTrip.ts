import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/reduced-motion';

/** The things on the phone's desk. Each one leads to a section. */
export type DeskThing = 'laptop' | 'cards' | 'handheld';

interface Trip {
  /** The thing being zoomed into or out of. */
  zoom: DeskThing | null;
  direction: 'in' | 'out' | null;
  /** Covers the screen while the page jumps. */
  veil: boolean;
}

const AT_REST: Trip = { zoom: null, direction: null, veil: false };

/**
 * Tapping a thing zooms into it and lands on its section, and going back does
 * the same in reverse. With reduced motion it goes straight there.
 */
export function useTrip() {
  const [trip, setTrip] = useState<Trip>(AT_REST);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const start = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const after = (ms: number, step: () => void) => timers.current.push(setTimeout(step, ms));

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const zoomInto = (thing: DeskThing, land: () => void) => {
    if (prefersReducedMotion()) return land();
    start();
    setTrip({ zoom: thing, direction: 'in', veil: false });
    after(290, () => setTrip({ zoom: thing, direction: 'in', veil: true }));
    after(540, () => {
      land();
      setTrip(AT_REST);
    });
  };

  const zoomOutOf = (thing: DeskThing, land: () => void) => {
    if (prefersReducedMotion()) return land();
    start();
    setTrip((current) => ({ ...current, veil: true }));
    after(220, () => {
      land();
      setTrip({ zoom: thing, direction: null, veil: true });
    });
    after(280, () => setTrip({ zoom: null, direction: 'out', veil: false }));
  };

  return { trip, zoomInto, zoomOutOf };
}
