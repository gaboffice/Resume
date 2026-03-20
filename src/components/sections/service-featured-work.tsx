import { ProjectCard } from '@/components/project-card';
import { EnrichedProject } from '@/lib/types';

interface ServiceFeaturedWorkProps {
  items: EnrichedProject[];
  title: string;
}

export const ServiceFeaturedWork = ({
  items,
  title,
}: ServiceFeaturedWorkProps) => {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="section-padding container max-w-full space-y-16 px-4 sm:px-6 md:space-y-18">
      <h2 className="text-4xl">{title}</h2>

      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((project, index) => (
          <ProjectCard key={index} project={project} className="h-[290px]" />
        ))}
      </div>
    </section>
  );
};
