import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Folder, Github, Power, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Picture from '@/components/desk/Picture';
import Ribbon from '@/components/desk/Ribbon';
import headshot from '@/components/desk/art/headshot.webp';
import { GAME_COVERS } from '@/components/desk/gameCovers';
import { contact, games } from '@/info/desk';
import { cn } from '@/lib/utils';
import skin from '../art/popup-handheld.webp';
import { button } from '../buttons';
import { slideIn } from '../motion';
import Popup from '../Popup';

const MENU_ITEM = 'group flex w-[76px] flex-col items-center gap-2 whitespace-nowrap text-[15px]/[1.1] font-bold text-[#e6e8fb]';

interface GamesPopupProps {
  now: Date;
  selected: number;
  onSelect: (index: number) => void;
  onOpenProjects: () => void;
  onOpenAbout: () => void;
  onClose: () => void;
}

export default function GamesPopup({
  now,
  selected,
  onSelect,
  onOpenProjects,
  onOpenAbout,
  onClose,
}: GamesPopupProps) {
  const game = games[selected];
  const code = game.links[0]?.href;
  const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`;

  return (
    <Popup
      name="handheld"
      label="Games"
      skin={skin}
      face={[194, 54, 1012, 736]}
      faceClass="flex flex-col rounded bg-[#1b2148] text-[#e6e8fb]"
      onClose={onClose}
      extras={
        <>
          {code && <ConsoleButton label="See the code for the selected game" box={[1273, 262, 60]} onClick={() => window.open(code, '_blank', 'noopener')} />}
          <ConsoleButton label="Close with the B button" box={[1319, 216, 60]} onClick={onClose} />
          <ConsoleButton label="Previous game" box={[28, 435, 54]} onClick={() => onSelect(selected - 1)} />
          <ConsoleButton label="Next game" box={[112, 435, 54]} onClick={() => onSelect(selected + 1)} />
        </>
      }
    >
      <div className="flex h-[70px] shrink-0 items-center gap-3.5 pb-0 pl-[26px] pr-[30px] pt-1.5">
        <Picture src={headshot} className="size-12 rounded-full border-[3px] border-gold object-cover object-[50%_20%]" />
        <h2 className="flex-1 font-heading text-[28px]/[1] font-bold text-[#fff4d6]">Games</h2>
        <span className="text-[20px]/[1] font-bold">{time}</span>
        <svg viewBox="0 0 34 18" width="34" height="18" aria-hidden="true">
          <rect x="1.5" y="1.5" width="27" height="15" rx="4" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <rect x="5" y="5" width="16" height="8" rx="1.6" fill="#8ed17f" />
          <path d="M32 6.5v5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>

      <motion.div key={`title-${selected}`} className="flex items-baseline gap-4 px-11 pb-3 pt-5" aria-live="polite" {...slideIn}>
        <h3 className="font-heading text-[32px]/[1.15] font-bold text-[#ffd06c]">{game.title}</h3>
        <small className="text-[16px]/[1.3] font-bold text-[#c3caf0]">Made by me, {game.year ?? 'in progress'}</small>
      </motion.div>
      <div className="-mt-1.5 h-[308px] shrink-0 overflow-hidden">
        <motion.div
          className="flex gap-5 px-11 py-3"
          initial={false}
          animate={{ x: -300 * Math.max(0, selected - 1) }}
          transition={{ duration: 0.38, ease: [0.25, 0.85, 0.3, 1] }}
        >
          {games.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={cn(
                'relative size-[280px] shrink-0 overflow-hidden rounded-lg transition-transform duration-200 hover:-translate-y-1',
                index === selected
                  ? 'shadow-[0_0_0_4px_#1b2148,0_0_0_9px_#f0b94a,0_10px_24px_rgba(6,8,28,.6)]'
                  : 'shadow-[0_8px_18px_rgba(6,8,28,.5)]',
              )}
              aria-label={item.title}
              aria-pressed={index === selected}
              onClick={() => onSelect(index)}
            >
              <Picture src={GAME_COVERS[item.id]} className="size-full" />
              {!item.year && <Ribbon className="absolute left-1.5 top-1 w-[158px]" />}
            </button>
          ))}
          {/* Room for more games, blank for now. */}
          {[1, 2].map((slot) => (
            <span key={slot} className="size-[280px] shrink-0 rounded-lg bg-[#252d61]" />
          ))}
        </motion.div>
      </div>
      <motion.div key={`info-${selected}`} className="flex min-h-[62px] items-center gap-7 px-11 pt-2.5" {...slideIn}>
        <div className="flex-1">
          <p className="text-[18px]/[1.52]">{game.description}</p>
          <p className="text-[16px]/[1.4] font-bold text-[#c3caf0]">{game.tools.join(', ')}</p>
        </div>
        {code && (
          <a className={button({ look: 'console' })} href={code} target="_blank" rel="noopener noreferrer">
            <Key color="#8ed17f">A</Key>See the code
          </a>
        )}
      </motion.div>

      <div className="flex flex-1 items-center justify-center gap-[34px]">
        <button type="button" className={MENU_ITEM} onClick={onOpenProjects}>
          <MenuIcon icon={Folder} color="#f0b94a" />
          Projects
        </button>
        <a className={MENU_ITEM} href={contact.github} target="_blank" rel="noopener noreferrer">
          <MenuIcon icon={Github} color="#8fb4ff" />
          GitHub
        </a>
        <button type="button" className={MENU_ITEM} onClick={onOpenAbout}>
          <MenuIcon icon={User} color="#8ed17f" />
          About me
        </button>
        <button type="button" className={MENU_ITEM} onClick={onClose}>
          <MenuIcon icon={Power} color="#f07a6a" />
          Turn off
        </button>
      </div>
      <div className="flex h-12 shrink-0 items-center justify-end gap-[26px] bg-[#141939] px-[26px] text-[16px]/[1] font-bold" aria-hidden="true">
        <span className="inline-flex items-center gap-[9px]">
          <Key color="#c9cff5">◀</Key>
          <Key color="#c9cff5">▶</Key>Browse
        </span>
        {code && (
          <span className="inline-flex items-center gap-[9px]">
            <Key color="#8ed17f">A</Key>See the code
          </span>
        )}
        <span className="inline-flex items-center gap-[9px]">
          <Key color="#f07a6a">B</Key>Close
        </span>
      </div>
    </Popup>
  );
}

function Key({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span className="inline-flex size-[26px] items-center justify-center rounded-full bg-[#1b181d] text-[15px]/[1] font-bold" style={{ color }}>
      {children}
    </span>
  );
}

function MenuIcon({ icon: Icon, color }: { icon: LucideIcon; color: string }) {
  return (
    <span
      className="flex size-[60px] items-center justify-center rounded-full bg-[#323b7c] transition-transform duration-200 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:scale-[1.12] group-hover:bg-[#414c98]"
      style={{ color }}
    >
      <Icon size={28} strokeWidth={2.2} aria-hidden="true" />
    </span>
  );
}

/** One of the real buttons on the handheld around the screen. */
function ConsoleButton({ label, box, onClick }: { label: string; box: [number, number, number]; onClick: () => void }) {
  const [left, top, size] = box;
  const style: CSSProperties = { left, top, width: size, height: size };
  return <button type="button" className="absolute z-[2] rounded-full hover:shadow-[0_0_0_4px_#f0b94a] active:bg-black/35" aria-label={label} onClick={onClick} style={style} />;
}
