import { motion } from 'framer-motion';
import Credits from '@/components/desk/Credits';
import LinkIcon from '@/components/desk/LinkIcon';
import ProjectIcon from '@/components/desk/ProjectIcon';
import Ribbon from '@/components/desk/Ribbon';
import { deskProjects } from '@/info/desk';
import type { DeskProject, ProjectId } from '@/info/desk';
import { cn } from '@/lib/utils';
import skin from '../art/popup-laptop.webp';
import { button } from '../buttons';
import { slideIn } from '../motion';
import Popup from '../Popup';

const DOT = 'size-[15px] shrink-0 rounded-full';

/** A sheet of paper with its corner folded over. */
const PAGE = cn(
  'relative mb-[9px] flex h-40 w-[132px] items-center justify-center rounded-[9px] transition-transform duration-[220ms] ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:-translate-y-[5px] group-hover:-rotate-[1.5deg]',
  'bg-[linear-gradient(225deg,transparent_25px,#22161a_25.5px,#22161a_28px,#fbf3e0_28.5px)] drop-shadow-[0_7px_7px_rgba(6,8,24,.45)]',
  "before:absolute before:inset-0 before:rounded-[9px] before:border-[3px] before:border-[#22161a] before:content-[''] before:[clip-path:polygon(0_0,calc(100%-36px)_0,100%_36px,100%_100%,0_100%)]",
  "after:absolute after:right-0 after:top-0 after:size-9 after:rounded-bl-lg after:border-b-[3px] after:border-l-[3px] after:border-[#22161a] after:bg-[#d8c69c] after:content-[''] after:[clip-path:polygon(0_0,100%_100%,0_100%)]",
);

interface ProjectsPopupProps {
  selected: ProjectId;
  onSelect: (id: ProjectId) => void;
  onClose: () => void;
}

export default function ProjectsPopup({ selected, onSelect, onClose }: ProjectsPopupProps) {
  const project = deskProjects.find(({ id }) => id === selected) ?? deskProjects[0];
  return (
    <Popup name="laptop" label="Projects" skin={skin} face={[81, 23, 1238, 712]} closeClass="right-10" onClose={onClose}>
      <div className="flex h-full flex-col rounded-[5px] bg-[#1d2540] text-[#e9e3d2]">
        <div className="flex h-[52px] shrink-0 items-center gap-2.5 bg-[#2b3658] px-5">
          <i className={cn(DOT, 'bg-[#e8735f]')} />
          <i className={cn(DOT, 'bg-[#eebf5a]')} />
          <i className={cn(DOT, 'bg-[#79bf7c]')} />
          <h2 className="ml-3.5 font-heading text-[25px]/[1] font-bold text-cream">Projects</h2>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_420px]">
          <div className="flex min-w-0 flex-col bg-[radial-gradient(circle_at_30%_20%,#2b3764,#1b2340_78%)]">
            <div className="grid flex-1 grid-cols-3 content-evenly gap-1.5 px-5 py-3.5">
              {deskProjects.map(({ id, title, type, year }) => (
                <button
                  key={id}
                  type="button"
                  className={cn(
                    'group flex flex-col items-center gap-1 rounded-[14px] border-2 px-2 pb-3 pt-3.5 text-center',
                    id === selected ? 'border-[#6f86cf] bg-[rgba(120,145,220,.26)]' : 'border-transparent hover:bg-[rgba(120,145,220,.14)]',
                  )}
                  aria-pressed={id === selected}
                  onClick={() => onSelect(id)}
                >
                  <span className={cn(PAGE, !year && 'pb-[30px] pr-2.5')}>
                    <ProjectIcon id={id} size={year ? 94 : 82} />
                    {!year && <Ribbon className="absolute left-1/2 top-[91px] -ml-[82px] h-[66px] w-[164px] overflow-visible" />}
                  </span>
                  <b className={cn('rounded-[7px] px-[9px] py-0.5 text-[18px]/[1.25] font-bold', id === selected ? 'bg-[#4a63b8] text-white' : 'text-[#f6eedb]')}>
                    {title}
                  </b>
                  <em className="text-[15px]/[1.2] font-medium not-italic text-[#b4c0e2]">{year ? `${type} · ${year}` : type}</em>
                </button>
              ))}
            </div>
            <div className="flex h-10 shrink-0 items-center justify-between border-t-2 border-[#2b3658] bg-[#19213c] px-6 text-[16px]/[1] font-medium text-[#b4c0e2]">
              <span>{deskProjects.length} items</span>
              <span>
                <Credits className="text-[#d5def7]" />
              </span>
            </div>
          </div>
          <div className="min-h-0 bg-[#182037]" aria-live="polite">
            <Details key={project.id} project={project} />
          </div>
        </div>
      </div>
    </Popup>
  );
}

function Details({ project }: { project: DeskProject }) {
  return (
    <motion.div className="h-full" {...slideIn}>
      <div className="flex h-[246px] items-center justify-center border-b-[3px] border-[#22161a] bg-paper">
        <ProjectIcon id={project.id} size={196} />
      </div>
      <div className="flex flex-col gap-[11px] px-[30px] py-6">
        <small className="text-[16px]/[1.3] font-bold text-peach">{project.type} · {project.year ?? 'In progress'}</small>
        <h3 className="font-heading text-[31px]/[1.15] font-bold text-cream">{project.title}</h3>
        <p className="text-[18px]/[1.52]">{project.description}</p>
        <div className="flex flex-wrap gap-[9px]">
          {project.tools.map((tool) => (
            <span key={tool} className="rounded-[7px] bg-[#2f4a62] px-3 py-1 text-[15px]/[1.4] font-bold text-[#cdeaf0]">
              {tool}
            </span>
          ))}
        </div>
        {project.links.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-[9px]">
            {project.links.map(({ label, href }) => (
              <a key={label} className={button({ look: 'laptop' })} href={href} target="_blank" rel="noopener noreferrer">
                <LinkIcon label={label} size={19} />
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
