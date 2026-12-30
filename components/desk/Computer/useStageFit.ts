import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

const WIDTH = 1440;
const HEIGHT = 900;

/**
 * How much of the picture may be cut off so it fills more of the window.
 * Everything that can be clicked stays in view. The sides match, so the laptop stays in the middle.
 */
const SPARE = { top: 45, right: 117, bottom: 80, left: 118 };

/** Below this line on the picture, labels under the lowest objects would not fit. */
const LABELS_END = 850;

/** Between the laptop and the name plate, for the hint when the bottom is cut off. */
const ABOVE_NAME_PLATE = 792;

function measure() {
  const { innerWidth, innerHeight } = window;

  const scale = Math.min(
    // Large enough to fill the window...
    Math.max(innerWidth / WIDTH, innerHeight / HEIGHT),
    // ...without cutting off anything that matters.
    innerWidth / (WIDTH - SPARE.left - SPARE.right),
    innerHeight / (HEIGHT - SPARE.top - SPARE.bottom),
  );
  const offset = (space: number, before: number, after: number) =>
    space >= 0 ? space / 2 : (space * before) / (before + after);
  const left = offset(innerWidth - WIDTH * scale, SPARE.left, SPARE.right);
  const top = offset(innerHeight - HEIGHT * scale, SPARE.top, SPARE.bottom);

  const cropped = (innerHeight - top) / scale < LABELS_END;

  return {
    left,
    top,
    scale,
    cropped,
    hintBottom: cropped ? innerHeight - (top + ABOVE_NAME_PLATE * scale) : undefined,
    popupScale: Math.min(innerWidth / WIDTH, innerHeight / HEIGHT),
  };
}

/** Fits the desk picture and the pop-ups to the window. */
export function useStageFit() {
  const [fit, setFit] = useState(measure);

  useEffect(() => {
    const update = () => setFit(measure());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const stage: CSSProperties = {
    transform: `translate(${fit.left}px, ${fit.top}px) scale(${fit.scale})`,
  };
  const popup: CSSProperties = { transform: `scale(${fit.popupScale})` };

  const hint: CSSProperties = { bottom: fit.hintBottom };

  return { stage, popup, hint, cropped: fit.cropped, fills: fit.left <= 0 && fit.top <= 0 };
}
