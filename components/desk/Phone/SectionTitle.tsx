import { cn } from '@/lib/utils';

/** A section's heading. It takes focus when its section opens, for screen readers, so it needs no outline. */
export default function SectionTitle({ children, className }: { children: string; className?: string }) {
  return (
    <h2
      tabIndex={-1}
      className={cn('mb-5 font-heading text-[40px]/[1.1] font-bold tracking-[-.6px] focus:outline-none', className)}
    >
      {children}
    </h2>
  );
}
