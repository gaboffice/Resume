import { ProjectFrontmatter } from '@/lib/types';

interface ProjectOverviewProps {
  title: string;
  description?: string;
  project: ProjectFrontmatter;
  labels: {
    project: string;
    year: string;
    context: string;
    area: string;
  };
  categoryLabel: string;
}

export function ProjectOverview({
  title,
  description,
  project,
  labels,
  categoryLabel,
}: ProjectOverviewProps) {
  return (
    <section className="section-padding container">
      <div className="grid gap-10 md:grid-cols-2">
        <h2 className="text-4xl">{title}</h2>
        {description && (
          <p className="text-muted-foreground text-lg">{description}</p>
        )}
      </div>

      <div className="mt-10 grid justify-between gap-6 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-lg">{labels.project}</p>
          <p className="text-lg">{project.name}</p>
        </div>

        {project.date && (
          <div className="flex flex-col gap-2">
            <p className="text-muted-foreground text-lg">{labels.year}</p>
            <p className="text-lg">{project.date}</p>
          </div>
        )}

        {project.industry && (
          <div className="flex flex-col gap-2">
            <p className="text-muted-foreground text-lg">{labels.context}</p>
            <p className="text-lg">{project.industry}</p>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-lg">{labels.area}</p>
          <p className="text-lg">{categoryLabel}</p>
        </div>
      </div>
    </section>
  );
}
