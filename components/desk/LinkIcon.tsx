import { ExternalLink, Github } from 'lucide-react';
import type { WorkLink } from '@/info/desk';

/** The logo for a link to a project or a game. */
export default function LinkIcon({ label, size }: { label: WorkLink['label']; size: number }) {
  if (label === 'Code') return <Github size={size} aria-hidden="true" />;
  if (label === 'Live site') return <ExternalLink size={size} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} aria-hidden="true">
      <path d="M6.002 1.61L0 12.004 6.002 22.39h11.996L24 12.004 17.998 1.61H6.002zm1.593 4.084h3.947c3.605 0 6.276 1.695 6.276 6.31 0 4.436-3.21 6.302-6.456 6.302H7.595V5.694zm2.517 2.449v7.714h1.241c2.646 0 3.862-1.55 3.862-3.861.009-2.569-1.096-3.853-3.767-3.853h-1.336z" />
    </svg>
  );
}
