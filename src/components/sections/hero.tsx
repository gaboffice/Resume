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
  return (
    <div className="flex min-h-0 flex-1 flex-col pt-0 pb-0">
      <section
        className={cn(
          'max relative m-4 mb-0! flex min-h-[min(100dvh,640px)] flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl p-4 pb-3 md:m-5 md:min-h-[min(100dvh,960px)] md:p-5 md:pb-4',
          'bg-foreground text-background',
        )}
      >
        <AnimatedBackground className="absolute inset-0 h-full w-full object-cover opacity-50 dark:opacity-100 dark:invert" projectId="0LAbEmh570lz56FzSfFp"/>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-5 px-4 py-6 text-center md:gap-6 md:py-8">
          <h1 className="max-w-5xl text-4xl leading-tight md:text-7xl lg:text-8xl">
            Gabriel de Oliveira Silva
          </h1>
          <p className="text-background/85 max-w-xl text-lg md:text-xl">
            {subtitle}
          </p>
        </div>

        <div className="hidden gap-6 p-6 [@media(min-width:1920px)]:grid [@media(min-width:1920px)]:grid-cols-4">
          {heroProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              showName={false}
              className="h-[290px] w-[438px]"
            />
          ))}
        </div>

        <Carousel
          opts={{
            align: 'start',
          }}
          className="flex w-full cursor-grab justify-center pb-1 [@media(min-width:1920px)]:hidden"
        >
          <CarouselContent className="">
            {heroProjects.map((project) => (
              <CarouselItem
                key={project.id}
                className="basis-[1/4] pl-5 first:pl-0 md:pl-6"
              >
                <ProjectCard
                  project={project}
                  showName={false}
                  className="h-[292px] w-[397px] md:h-[290px] md:w-[438px]"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
    </div>
  );
}
