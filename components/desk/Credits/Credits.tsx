import { pictureCredit } from '@/info/desk';
import { cn } from '@/lib/utils';

/** The credit that the license for the project pictures asks for. */
export default function Credits({ className }: { className?: string }) {
  const link = cn('underline', className);
  return (
    <>
      Project pictures by <a className={link} href={pictureCredit.source}>
        Streamline
      </a>
      ,{' '}
      <a className={link} href={pictureCredit.license}>
        CC BY 4.0
      </a>
    </>
  );
}
