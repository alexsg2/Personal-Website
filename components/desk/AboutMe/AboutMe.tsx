import type { ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, CornerDownRight, Github, Linkedin, Mail } from 'lucide-react';
import headshot from '@/components/desk/art/headshot.webp';
import Picture from '@/components/desk/Picture';
import { about, contact } from '@/info/desk';
import { getImagePath } from '@/lib/image-path';
import { cn } from '@/lib/utils';

const RESUME = getImagePath('/resume.pdf');
const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' };
const ICONS = [
  { label: 'Email', icon: Mail, href: contact.email },
  { label: 'GitHub', icon: Github, href: contact.github, ...NEW_TAB },
  { label: 'LinkedIn', icon: Linkedin, href: contact.linkedin, ...NEW_TAB },
];

/** A quiet link, for the row under the text. */
export const QUIET_LINK =
  'inline-flex items-center gap-1 text-[16px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]';

interface AboutMeProps {
  heading: ReactNode;
  /** Sets the columns and the space between them. */
  className?: string;
  photoClassName?: string;
  /** More links, after the resume. */
  links?: ReactNode;
}

/**
 * A photo with the ways to reach me under it, then who I am. The card and the phone share it.
 * It takes its colors from --accent, --muted and --outline.
 */
export default function AboutMe({ heading, className, photoClassName, links }: AboutMeProps) {
  return (
    <div className={cn('grid w-full', className)}>
      <div className="flex flex-col">
        <div className={cn('relative overflow-hidden rounded-xl border-[3px] border-[var(--outline)]', photoClassName)}>
          <Picture src={headshot} alt="Alex Georgiev" className="absolute inset-0 size-full object-cover object-top" />
        </div>
        <div className="mt-2 flex justify-center">
          {ICONS.map(({ label, icon: Icon, ...link }) => (
            <a
              key={label}
              className="flex size-11 items-center justify-center text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              aria-label={label}
              {...link}
            >
              <Icon size={21} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div>
        {heading}
        <div className="space-y-3 [&>p]:text-pretty">
          {about.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <p className="mb-1 mt-5 text-[16px] text-[var(--muted)]">Currently:</p>
        <ul className="space-y-1 text-[16px]/[1.35] font-bold">
          {about.currently.map((line) => (
            <li key={line} className="flex gap-2">
              <CornerDownRight className="mt-0.5 shrink-0 text-[var(--accent)]" size={17} strokeWidth={2.4} aria-hidden="true" />
              {line}
            </li>
          ))}
        </ul>

        <div className="mt-3 flex flex-wrap gap-x-6 [&>*]:min-h-11">
          <a className={QUIET_LINK} href={RESUME} download>
            Download resume
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a className={QUIET_LINK} href={RESUME} {...NEW_TAB}>
            View resume
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {links}
        </div>
      </div>
    </div>
  );
}
