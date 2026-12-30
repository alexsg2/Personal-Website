import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { StaticImageData } from 'next/image';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type PopupName = 'laptop' | 'note' | 'handheld' | 'board' | 'card';

export interface PopupProps {
  name: PopupName;
  label: string;
  /** The object itself, enlarged. Left out when it is drawn by the pop-up. */
  skin?: StaticImageData;
  /** Left, top, width and height of the part of the skin that holds the content. */
  face: [number, number, number, number];
  faceClass?: string;
  closeClass?: string;
  onClose: () => void;
  children: ReactNode;
  /** Placed over the skin, outside the face. */
  extras?: ReactNode;
}

interface Lift {
  size: string;
  /** The object's place on the desk, seen from the middle of the screen. */
  from: { x: number; y: number; scale: number; rotate: number };
  /** The tilt it swings through on its way up. */
  swing: number;
}

const LIFTS: Record<PopupName, Lift> = {
  laptop: { size: 'h-[850px] w-[1400px]', from: { x: 2, y: 117, scale: 0.247, rotate: 0 }, swing: 0 },
  board: { size: 'h-[850px] w-[1400px]', from: { x: -540, y: -224, scale: 0.258, rotate: -2 }, swing: 0.2 },
  card: { size: 'h-[690px] w-[1240px]', from: { x: -326, y: 291, scale: 0.121, rotate: -8 }, swing: 0.3 },
  note: { size: 'h-[846px] w-[1000px]', from: { x: 141, y: -24, scale: 0.067, rotate: 3 }, swing: -0.4 },
  handheld: { size: 'h-[828px] w-[1400px]', from: { x: 346, y: 255, scale: 0.183, rotate: 9 }, swing: -1.1 },
};

const EASE = [0.25, 0.85, 0.3, 1] as const;

/** An object from the desk, picked up and enlarged to nearly fill the screen. */
export default function Popup({ name, label, skin, face, faceClass, closeClass, onClose, children, extras }: PopupProps) {
  const [left, top, width, height] = face;
  const { size, from, swing } = LIFTS[name];
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButton.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      className={cn('relative shrink-0', size)}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      initial={{ opacity: 0.2, ...from }}
      animate={{ opacity: 1, x: [from.x, 0, 0], y: [from.y, -4, 0], scale: [from.scale, 1.018, 1], rotate: [from.rotate, swing, 0] }}
      transition={{ duration: 0.56, times: [0, 0.72, 1], ease: EASE, opacity: { duration: 0.12, ease: EASE } }}
      exit={{ opacity: 0, y: 26, scale: 0.93, transition: { duration: 0.2, ease: [0.5, 0, 0.9, 0.5] } }}
    >
      {skin && <div className="absolute inset-0 bg-[length:100%_100%]" style={{ backgroundImage: `url(${skin.src})` }} />}
      <div className={cn('absolute overflow-hidden', faceClass)} style={{ left, top, width, height }}>
        {children}
      </div>
      {extras}
      <button
        ref={closeButton}
        type="button"
        className={cn(
          'absolute -right-2 -top-2 z-[3] flex size-[52px] items-center justify-center rounded-full border-[3px] border-ink bg-paper text-[#4a2a20] shadow-[0_5px_12px_rgba(10,4,4,.5)] transition-transform duration-200 hover:rotate-90 hover:scale-[1.08] active:scale-[.98]',
          closeClass,
        )}
        aria-label="Close"
        onClick={onClose}
      >
        <X size={22} strokeWidth={2.6} aria-hidden="true" />
      </button>
    </motion.div>
  );
}
