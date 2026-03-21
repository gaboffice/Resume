import Image from 'next/image';

import { ProjectImage } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ProjectHeroProps {
  title: string;
  image: ProjectImage;
  titleClassName?: string;
}

export function ProjectHero({ title, image, titleClassName }: ProjectHeroProps) {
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
      </div>
    </section>
  );
}
