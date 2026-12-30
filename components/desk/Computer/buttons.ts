import { cva } from 'class-variance-authority';

export const button = cva(
  'inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-[10px] px-5 text-[16px]/[1] font-bold transition duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-[.97]',
  {
    variants: {
      look: {
        dark: 'bg-espresso text-paper hover:bg-[#5a4036] hover:text-white',
        laptop: 'bg-peach text-[#231620] hover:bg-[#ffbf8a]',
        console: 'bg-gold text-[#22193a] hover:bg-[#ffd06c]',
      },
    },
    defaultVariants: { look: 'dark' },
  },
);

/** Underlined handwriting, for buttons on paper. */
export const handButton =
  'border-b-[3px] border-[#c0603a] px-0.5 pt-1.5 font-hand text-[19px]/[32px] font-bold text-rust transition duration-150 hover:border-[#5a1c12] hover:text-[#5a1c12]';
