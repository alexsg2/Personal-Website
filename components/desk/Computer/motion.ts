/** What the details do when something else is chosen. */
export const slideIn = {
  initial: { opacity: 0, x: 14 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.28, ease: 'easeOut' },
} as const;
