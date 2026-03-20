import { ServiceCard } from '@/components/sections/service-card';
import { getAllServices } from '@/lib/services';
import { createT, localizeServiceFrontmatter } from '@/lib/messages';
import type { Locale } from '@/lib/i18n';

export const Services = async ({ locale }: { locale: Locale }) => {
  const servicesRaw = await getAllServices();
  const { t } = createT(locale);
  const services = servicesRaw.map((s) => localizeServiceFrontmatter(s, locale));

  return (
    <section className="hero-padding container max-w-full space-y-18 px-4 sm:px-6 md:space-y-20 lg:space-y-26">
      <div className="grid gap-10 md:grid-cols-2">
        <h1 className="text-4xl">{t('servicesPage.title')}</h1>
        <p className="text-muted-foreground text-lg">{t('servicesPage.intro')}</p>
      </div>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-12">
        {services.map((service) => (
          <ServiceCard
            key={service.slug}
            slug={service.slug}
            title={service.title}
            image={service.image}
            shortDescription={service.shortDescription}
            tags={service.tags}
            viewLabel={t('serviceCard.view')}
          />
        ))}
      </div>
    </section>
  );
};
