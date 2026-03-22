import { ProjectCard } from '@/components/project-card';
import { AnimatedBackground } from '@/components/sections/animated-background';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { getAllProjectsWithLogos } from '@/lib/projects';
import { localizeEnrichedProject } from '@/lib/messages';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export async function Hero({
  subtitle,
  locale,
}: {
  subtitle: string;
  locale: Locale;
}) {
  const allProjects = await getAllProjectsWithLogos();
  const heroProjects = allProjects
    .slice(0, 4)
    .map((p) => localizeEnrichedProject(p, locale));
  const cardShell =
    'aspect-[438/290] w-full min-h-0 shrink-0 overflow-hidden rounded-lg';

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <section
        className={cn(
          'site-frame-gutter-x relative mt-4 mb-0 flex min-h-[min(100dvh,36rem)] flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl p-4 pb-3 md:mt-5 md:min-h-[min(100dvh,52rem)] md:p-5 md:pb-4',
          'bg-foreground text-background',
        )}
      >
        <AnimatedBackground className="absolute inset-0 h-full w-full object-cover opacity-50 dark:opacity-100 dark:invert" projectId="0LAbEmh570lz56FzSfFp"/>

        <div className="relative z-10 flex w-full max-w-full flex-1 flex-col items-center justify-center gap-5 px-2 py-6 text-center sm:px-4 md:gap-6 md:py-8">
          <h1 className="max-w-5xl text-4xl leading-tight md:text-7xl lg:text-8xl">
            Gabo
          </h1>
          <p className="text-background/85 max-w-xl text-base md:text-lg lg:text-xl">
            {subtitle}
          </p>
        </div>

        <div className="mt-auto hidden w-full max-w-full flex-1 flex-col justify-end xl:flex">
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 xl:gap-6">
            {heroProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                showName={false}
                className={cardShell}
              />
            ))}
          </div>
        </div>

        <Carousel
          opts={{
            align: 'start',
            containScroll: 'trimSnaps',
          }}
          className="mt-auto w-full max-w-full cursor-grab pb-1 xl:hidden"
        >
          <CarouselContent className="-ml-3 sm:-ml-4 md:-ml-5">
            {heroProjects.map((project, index) => {
              const [first, second] = heroProjects;
              const logoOverride =
                index === 0 && second
                  ? second.Logo
                  : index === 1 && first
                    ? first.Logo
                    : undefined;

              return (
                <CarouselItem
                  key={project.id}
                  className="min-w-0 basis-[min(100%,20rem)] pl-3 sm:basis-1/2 sm:pl-4 md:basis-[42%] md:pl-5 lg:basis-1/3"
                >
                  <ProjectCard
                    project={project}
                    showName={false}
                    className={cardShell}
                    logoOverride={logoOverride}
                    logoOverlayClassName={
                      index === 1
                        ? 'left-[61px] top-[5px] right-0 bottom-0'
                        : undefined
                    }
                    imageClassName={
                      index === 0 ? 'translate-y-2 md:translate-y-3' : undefined
                    }
                  />
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </section>
    </div>
  );
}
