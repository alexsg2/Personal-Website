import type { ReactNode } from 'react';
import type { StaticImageData } from 'next/image';
import Picture from '@/components/desk/Picture';
import { cn } from '@/lib/utils';

export interface DeskObjectProps {
  /** Read out by screen readers. */
  label: string;
  /** Shown on hover and focus. */
  tip: string;
  art: { day: StaticImageData; night: StaticImageData };
  day: boolean;
  /** Left, top, width and height on the 1440 by 900 picture. */
  box: [number, number, number, number];
  /** Its label goes above it when the bottom of the picture is cut off. */
  lowest?: boolean;
  onOpen: () => void;
  children?: ReactNode;
}

/** Something on the desk that lifts, glows and opens when clicked. */
export default function DeskObject({ label, tip, art, day, box, lowest, onOpen, children }: DeskObjectProps) {
  const [left, top, width, height] = box;
  return (
    <button
      type="button"
      className="group absolute focus-visible:outline-none"
      aria-label={label}
      onClick={onOpen}
      style={{ left, top, width, height }}
    >
      <span className="absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:-translate-y-[7px] group-hover:scale-[1.035] group-focus-visible:-translate-y-[7px] group-focus-visible:scale-[1.035] group-active:-translate-y-0.5 group-active:scale-[1.01] group-active:duration-75">
        <Picture
          src={day ? art.day : art.night}
          className="absolute inset-0 size-full opacity-0 [transition:opacity_.14s,filter_.28s] group-hover:opacity-100 group-hover:drop-shadow-lifted group-focus-visible:opacity-100 group-focus-visible:drop-shadow-lifted"
        />
        {children}
      </span>
      <span
        className={cn(
          'absolute left-1/2 top-[calc(100%+4px)] z-[3] -translate-x-1/2 translate-y-1.5 whitespace-nowrap rounded-lg bg-paper px-[13px] pb-1 pt-[3px] text-[15px]/[1.4] font-bold text-espresso opacity-0 shadow-[0_3px_10px_rgba(20,8,6,.45)] transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100',
          lowest && 'group-data-[cropped=true]/stage:bottom-[calc(100%+10px)] group-data-[cropped=true]/stage:top-auto',
        )}
      >
        {tip}
      </span>
    </button>
  );
}
