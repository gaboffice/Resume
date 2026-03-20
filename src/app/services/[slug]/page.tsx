import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';

import {
  BrandIdentityIcon,
  DiamondShapesIcon,
  DropletIcon,
  LogoDesignIcon,
} from '@/components/icons/service-icons';
import { Cta } from '@/components/sections/cta';
import { Process } from '@/components/sections/process';
import { ServiceFeaturedWork } from '@/components/sections/service-featured-work';
import { ServiceHero } from '@/components/sections/service-hero';
import { ServiceWhatYouGet } from '@/components/sections/service-what-you-get';
import { getLocale } from '@/lib/locale';
import {
  createT,
  localizeEnrichedProject,
  localizeServiceFrontmatter,
} from '@/lib/messages';
import {
  getServiceBySlug,
  getServiceSlugs,
  resolveFeaturedWork,
} from '@/lib/services';
import { ServiceFrontmatter } from '@/lib/types';

const iconMap = {
  LogoDesignIcon,
  BrandIdentityIcon,
  DropletIcon,
  DiamondShapesIcon,
};

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = await getServiceSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ''),
  }));
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return notFound();
  }

  const { frontmatter: rawFm } = await compileMDX<ServiceFrontmatter>({
    source: service.content,
    options: { parseFrontmatter: true },
  });

  const locale = await getLocale();
  const { t } = createT(locale);
  const frontmatter = localizeServiceFrontmatter(rawFm, locale);

  const mappedWhatYouGet = frontmatter.whatYouGet.map(
    (item: {
      icon: string;
      title: string;
      description: string;
      image?: string;
    }) => ({
      ...item,
      icon: iconMap[item.icon as keyof typeof iconMap] || LogoDesignIcon,
    }),
  );

  const featuredWorkItems = await resolveFeaturedWork(frontmatter);
  const localizedFeatured = featuredWorkItems.map((p) =>
    localizeEnrichedProject(p, locale),
  );

  return (
    <>
      <ServiceHero title={frontmatter.pageTitle} image={frontmatter.heroImage} />

      <section className="section-padding container max-w-full grid gap-10 px-4 sm:px-6 md:grid-cols-2">
        <h2 className="text-4xl">{frontmatter.title}</h2>
        <p className="text-muted-foreground text-lg">
          {frontmatter.description}
        </p>
      </section>

      <ServiceWhatYouGet
        items={mappedWhatYouGet}
        sectionTitle={t('servicesPage.whatYouGet')}
      />

      <Process
        title={`${t('servicesPage.processServicePrefix')} — ${frontmatter.title}`}
        steps={frontmatter.process}
      />

      <ServiceFeaturedWork
        items={localizedFeatured}
        title={t('servicesPage.featuredTitle')}
      />

      <Cta />
    </>
  );
}
