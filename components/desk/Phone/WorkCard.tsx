import type { ReactNode } from 'react';
import LinkIcon from '@/components/desk/LinkIcon';
import Ribbon from '@/components/desk/Ribbon';
import type { Work } from '@/info/desk';

/** The list the cards sit in: one column on a phone, two where both have room. */
export const CARD_LIST = 'grid gap-4 md:grid-cols-2 md:gap-6';

interface WorkCardProps {
  work: Work;
  /** One or two lines about it. */
  summary: string;
  /** The picture in the corner. */
  picture: ReactNode;
}

/** A project or a game: what it is, when I made it, what it is made with and where to find it. */
export default function WorkCard({ work, summary, picture }: WorkCardProps) {
  const { title, type, year, tools, links } = work;
  return (
    <li className="flex flex-col rounded-[20px] border-[3px] border-[var(--outline)] bg-[var(--card-bg)] p-4">
      <div className="flex items-center gap-3.5">
        {picture}
        <div className="min-w-0 flex-1">
          <div className="flex h-8 items-center justify-between">
            <span className="whitespace-nowrap text-[15px]/[1.3] text-[var(--muted)]">{year ? `${type} · ${year}` : type}</span>
            {year ? (
              <span className="-mr-3 flex">
                {links.map(({ label, href }) => (
                  <a
                    key={label}
                    className="grid size-11 place-items-center text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                    aria-label={`${title}: ${label}`}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkIcon label={label} size={21} />
                  </a>
                ))}
              </span>
            ) : (
              <Ribbon className="-mr-1.5 h-[46px] w-[114px] shrink-0 -translate-y-1.5" />
            )}
          </div>
          <h3 className="mt-0.5 font-heading text-[20px]/[1.2] font-bold">{title}</h3>
        </div>
      </div>
      <p className="mb-3.5 mt-3 flex-1 text-[16px]/[1.5]">{summary}</p>
      <ul className="flex flex-wrap gap-1.5" aria-label="Made with">
        {tools.map((tool) => (
          <li
            key={tool}
            className="rounded-full bg-[color-mix(in_srgb,var(--accent)_13%,transparent)] px-3 py-1 text-[14px]/[1.35] font-bold text-[color-mix(in_srgb,var(--accent)_72%,var(--foreground))]"
          >
            {tool}
          </li>
        ))}
      </ul>
    </li>
  );
}
