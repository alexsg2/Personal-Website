import { useEffect } from 'react';
import type { StaticImageData } from 'next/image';

/** Fetches pictures one at a time once the desk has settled, so pop-ups open with their art ready. */
export function usePreload(images: StaticImageData[]) {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const fetchFrom = (index: number) => {
      if (index >= images.length) return;
      const image = new Image();
      image.onload = image.onerror = () => {
        timer = setTimeout(() => fetchFrom(index + 1), 150);
      };
      image.src = images[index].src;
    };
    timer = setTimeout(() => fetchFrom(0), 3500);
    return () => clearTimeout(timer);
  }, [images]);
}
