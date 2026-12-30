import ProjectIcon from '@/components/desk/ProjectIcon';
import { newest } from '@/info/desk';
import type { GameId, ProjectId } from '@/info/desk';
import { cn } from '@/lib/utils';
import skin from '../art/popup-note.webp';
import { handButton } from '../buttons';
import Popup from '../Popup';

interface NewestPopupProps {
  onOpen: (id: ProjectId | GameId) => void;
  onClose: () => void;
}

export default function NewestPopup({ onOpen, onClose }: NewestPopupProps) {
  return (
    <Popup name="note" label="Newest" skin={skin} face={[6, 6, 988, 822]} faceClass="pb-5 pl-14 pr-[60px] pt-[104px] text-[#5a3226]" onClose={onClose}>
      <h2 className="origin-left -rotate-2 font-hand text-[92px]/[.8] font-bold text-rust">New!</h2>
      <svg className="mb-2.5 mt-1 h-[17px] w-56" viewBox="0 0 210 16" aria-hidden="true">
        <path d="M4 9Q28 1 54 8T106 8T158 8T206 6" fill="none" stroke="#c0603a" strokeWidth="5" strokeLinecap="round" />
      </svg>
      {newest.map(({ id, title, now, next }, index) => (
        <div key={id} className={cn('flex items-center gap-[30px] pb-[30px] pt-[26px]', index > 0 && 'border-t-[3px] border-[rgba(138,53,39,.25)]')}>
          <ProjectIcon id={id} size={156} />
          <div>
            <h3 className="font-hand text-[33px]/[1.1] font-bold text-rust">{title}</h3>
            <p className="font-hand text-[24px]/[1.36] font-normal text-[#4a281e]">
              <b className="font-bold">Now:</b> {now}
            </p>
            <p className="font-hand text-[24px]/[1.36] font-normal text-[#4a281e]">
              <b className="font-bold">Next:</b> {next}
            </p>
            <button type="button" className={handButton} onClick={() => onOpen(id)}>
              Take a look
            </button>
          </div>
        </div>
      ))}
    </Popup>
  );
}
