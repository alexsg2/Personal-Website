import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { prefersReducedMotion } from '@/lib/reduced-motion';
import type { Mood } from './moods';
import { PLAYLISTS, SECONDS } from './schedule';
import type { Visitor } from './schedule';

const FIRST_WAIT = 4000;
const QUIET_TIME = 7000;

function watchVisibility(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
}

/**
 * Sends one thing past the window at a time, with a quiet stretch in between.
 * It holds still while `covered` is true or the tab is hidden, and nothing
 * comes by when the visitor prefers reduced motion.
 */
export function useVisitor(mood: Mood, covered: boolean) {
  const hidden = useSyncExternalStore(watchVisibility, () => document.hidden, () => false);
  const paused = covered || hidden;
  const [visitor, setVisitor] = useState<Visitor | null>(null);
  const timeLeft = useRef(FIRST_WAIT);
  const turns = useRef<Partial<Record<Mood, number>>>({});

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;

    const started = performance.now();
    let finished = false;
    const timer = setTimeout(() => {
      finished = true;
      if (visitor) {
        timeLeft.current = QUIET_TIME;
        setVisitor(null);
        return;
      }
      const turn = turns.current[mood] ?? 0;
      const next = PLAYLISTS[mood][turn % PLAYLISTS[mood].length];
      turns.current[mood] = turn + 1;
      timeLeft.current = SECONDS[next] * 1000;
      setVisitor(next);
    }, timeLeft.current);

    return () => {
      clearTimeout(timer);
      if (!finished) {
        timeLeft.current = Math.max(0, timeLeft.current - (performance.now() - started));
      }
    };
  }, [paused, visitor, mood]);

  return { visitor, paused };
}
