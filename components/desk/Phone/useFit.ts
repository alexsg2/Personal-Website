import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

const PICTURE_WIDTH = 390;
/** The shortest screen, in picture units, that still shows everything on the desk. */
const SHORTEST_SCREEN = 660;

/** How much to scale the 390px wide pictures so they fill the screen without losing the desk. */
export function useFit(screen: RefObject<HTMLElement | null>) {
  const [fit, setFit] = useState({ scale: 1, fillsWidth: true });

  useEffect(() => {
    if (!screen.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const scale = Math.min(width / PICTURE_WIDTH, height / SHORTEST_SCREEN);
      setFit({ scale, fillsWidth: PICTURE_WIDTH * scale >= width - 1 });
    });
    observer.observe(screen.current);
    return () => observer.disconnect();
  }, [screen]);

  return fit;
}
