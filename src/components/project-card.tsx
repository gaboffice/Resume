import Image from 'next/image';
import Link from 'next/link';

import { EnrichedProject, LogoComponent } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: EnrichedProject;
  /**
   * Whether to show the project name below the image
   * @default true
   */
  showName?: boolean;
  className?: string;
  /** Replaces default `inset-0` on the logo overlay (e.g. fine-tuned offsets per layout). */
  logoOverlayClassName?: string;
  /** Troca o componente de logo (ex.: carrossel do hero). */
  logoOverride?: LogoComponent;
  /** Classes extra na imagem (ex.: `translate-y`, `object-position`). */
  imageClassName?: string;
}

export function ProjectCard({
  project,
  showName = true,
  className,
  logoOverlayClassName,
  logoOverride,
  imageClassName: imageClassNameProp,
}: ProjectCardProps) {
  const {
    Logo: ProjectLogo,
    images,
    name,
    slug,
    logoClassName,
    imageClassName,
    hideLogoOverlay,
  } = project;
  const Logo = logoOverride ?? ProjectLogo;
  const primaryImage = images[0]; // Use first image

  return (
    <Link
      href={`/projects/${slug}`}
      className={cn('group flex flex-col items-start gap-4')}
    >
      <div className={cn('relative h-full w-full overflow-hidden', className)}>
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt}
          fill
          className={cn(
            'object-cover transition-all duration-500 ease-out group-hover:scale-110',
            imageClassName,
            imageClassNameProp,
            !hideLogoOverlay && 'group-hover:blur-[5px]',
          )}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/3" />
        {/* Project logo overlay */}
        {!hideLogoOverlay && (
          <div
            className={cn(
              'absolute flex items-center justify-center transition-all delay-50 duration-1000 ease-out group-hover:scale-80',
              logoOverlayClassName ?? 'inset-0',
            )}
          >
            <Logo
              className={cn(
                'flex h-24 text-white',
                logoClassName, // Custom logo classes from MDX
              )}
              wordmarkClassName="hidden"
            />
          </div>
        )}
      </div>
      {showName && <h3 className="text-lg">{name}</h3>}
    </Link>
  );
}
