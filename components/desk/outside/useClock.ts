import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { moodAt } from './moods';

/** The visitor's time, the view that goes with it, and the clock tower's hands. */
export function useClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const check = () => setNow(new Date());
    const timer = setInterval(check, 30_000);
    // Timers slow down in a hidden tab, so look again as soon as it is back.
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  const hands = {
    '--hour-hand': `${(now.getHours() % 12) * 30 + now.getMinutes() / 2}deg`,
    '--minute-hand': `${now.getMinutes() * 6}deg`,
  } as CSSProperties;

  return { now, mood: moodAt(now), hands };
}
