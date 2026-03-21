import { ProjectCard } from '@/components/project-card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getLocale } from '@/lib/locale';
import { createT, localizeEnrichedProject } from '@/lib/messages';
import { getAllProjectsWithLogos } from '@/lib/projects';

export default async function ProjectsPage() {
  const locale = await getLocale();
  const { t } = createT(locale);
  const allProjects = await getAllProjectsWithLogos();
  const localizedProjects = allProjects.map((p) =>
    localizeEnrichedProject(p, locale),
  );

  const categories = [
    { value: 'all', label: t('projectsPage.tabAll') },
    { value: 'web-development', label: t('projectsPage.tabWeb') },
    { value: 'ui-design', label: t('projectsPage.tabUi') },
  ];

  return (
    <div className="hero-padding container flex max-w-full flex-col gap-10 px-4 sm:px-6">
      <h1 className="text-4xl">{t('projectsPage.title')}</h1>

      <Tabs defaultValue="all" className="w-full">
        <ScrollArea className="pb-2" orientation="horizontal">
          <TabsList className="w-full justify-start sm:w-auto">
            {categories.map((category) => (
              <TabsTrigger key={category.value} value={category.value}>
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </ScrollArea>

        {categories.map((category) => {
          const filteredProjects =
            category.value === 'all'
              ? localizedProjects
              : localizedProjects.filter(
                  (project) => project.category === category.value,
                );

          return (
            <TabsContent key={category.value} value={category.value}>
              <div className="grid gap-x-6 gap-y-12 pt-12 sm:grid-cols-2 lg:min-h-0 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    className="h-[290px]"
                  />
                ))}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
