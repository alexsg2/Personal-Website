import type { ImgHTMLAttributes } from 'react';
import type { StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';

interface PictureProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  src: StaticImageData;
  /** Leave it out for pictures that are only decoration. */
  alt?: string;
}

/**
 * A picture from one of the art folders. The export serves images as they are
 * and the desk sets every size itself, so next/image has nothing to add here.
 */
export default function Picture({ src, alt = '', className, ...rest }: PictureProps) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src.src} alt={alt} draggable={false} className={cn('max-w-none', className)} {...rest} />;
}
