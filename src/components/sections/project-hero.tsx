import Image from 'next/image';

import { ProjectImage } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ProjectHeroProps {
  title: string;
  image: ProjectImage;
  titleClassName?: string;
  /** Imagem alta (ex.: página inteira do Figma) com scroll vertical na área do hero. */
  imageScrollable?: boolean;
  imageIntrinsicWidth?: number;
  imageIntrinsicHeight?: number;
}

export function ProjectHero({
  title,
  image,
  titleClassName,
  imageScrollable,
  imageIntrinsicWidth = 1600,
  imageIntrinsicHeight = 7476,
}: ProjectHeroProps) {
  return (
    <section
      className={cn('hero-padding space-y-18 md:space-y-20 lg:space-y-26')}
    >
      <h1
        className={cn(
          'container text-center text-5xl md:text-6xl lg:text-7xl',
          titleClassName,
        )}
      >
        {title}
      </h1>
      <div className="bigger-container">
        {imageScrollable ? (
          <div
            className={cn(
              'relative w-full overflow-y-auto overflow-x-hidden rounded-lg border border-border/40 bg-muted/20',
              'h-[min(42vh,24rem)] md:h-[min(50vh,28rem)] lg:h-[min(85vh,56.25rem)]',
              'touch-pan-y',
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={imageIntrinsicWidth}
              height={imageIntrinsicHeight}
              className="h-auto w-full object-left-top"
              sizes="100vw"
              priority
            />
          </div>
        ) : (
          <div className="relative h-[335px] w-full overflow-hidden md:h-[450px] lg:h-[900px]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>
        )}
      </div>
    </section>
  );
}
