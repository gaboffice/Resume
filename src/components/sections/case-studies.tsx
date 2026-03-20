import { CaseStudyCarousel } from '@/components/sections/case-study-carousel';
import { getAllProjects } from '@/lib/projects';
import { getLocale } from '@/lib/locale';
import { localizeProjectFrontmatter } from '@/lib/messages';
import type { ProjectFrontmatter } from '@/lib/types';

export const CaseStudies = async () => {
  const locale = await getLocale();
  const allProjects = await getAllProjects();
  const order = ['mikescales', 'vrib', 'oper'] as const;
  const caseStudyProjects = order
    .map((slug) => allProjects.find((p) => p.slug === slug))
    .filter((p): p is ProjectFrontmatter => p !== undefined)
    .map((p) => localizeProjectFrontmatter(p, locale));

  const [first, second, third] = caseStudyProjects;

  if (!first || !second || !third) {
    return null;
  }

  return (
    <section className="overflow-hidden">
      <CaseStudyCarousel project={first} useIcon={false} />
      <CaseStudyCarousel
        project={second}
        useIcon={true}
        hidePrevItem={true}
      />
      <CaseStudyCarousel
        project={third}
        useIcon={true}
        hidePrevItem={true}
      />
    </section>
  );
};
