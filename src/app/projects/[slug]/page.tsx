import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';

import { Process } from '@/components/sections/process';
import { ProjectGallery } from '@/components/sections/project-gallery';
import { ProjectHero } from '@/components/sections/project-hero';
import { ProjectOverview } from '@/components/sections/project-overview';
import { getLocale } from '@/lib/locale';
import { createT, localizeProjectFrontmatter } from '@/lib/messages';
import {
  getProjectBySlug,
  getProjectSlugs,
} from '@/lib/projects';
import { ProjectFrontmatter } from '@/lib/types';

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ''),
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return notFound();
  }

  const { frontmatter: rawFm } = await compileMDX<ProjectFrontmatter>({
    source: project.content,
    options: { parseFrontmatter: true },
  });

  const locale = await getLocale();
  const { t } = createT(locale);
  const frontmatter = localizeProjectFrontmatter(rawFm, locale);

  const heroImage = frontmatter.images[0];
  const galleryImages = frontmatter.images.slice(1);

  const categoryLabel = t(`project.categories.${frontmatter.category}`);

  return (
    <>
      <ProjectHero
        title={frontmatter.heroTitle ?? frontmatter.name}
        image={heroImage}
        titleClassName={frontmatter.heroTitleClassName}
        imageScrollable={frontmatter.heroImageScrollable}
        imageIntrinsicWidth={frontmatter.heroImageWidth}
        imageIntrinsicHeight={frontmatter.heroImageHeight}
      />

      <ProjectOverview
        title={t('project.overviewTitle')}
        description={frontmatter.description}
        project={frontmatter}
        labels={{
          project: t('project.metaProject'),
          year: t('project.metaYear'),
          context: t('project.metaContext'),
          area: t('project.metaArea'),
        }}
        categoryLabel={categoryLabel}
      />

      {galleryImages.length >= 2 && (
        <ProjectGallery images={galleryImages.slice(0, 2)} />
      )}

      {frontmatter.process && frontmatter.process.length > 0 && (
        <Process
          title={`${t('project.processPrefix')} — ${frontmatter.name}`}
          steps={frontmatter.process}
        />
      )}

      {galleryImages.length >= 4 && (
        <ProjectGallery images={galleryImages.slice(2, 4)} />
      )}
    </>
  );
}
