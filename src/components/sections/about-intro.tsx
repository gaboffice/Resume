import Image from 'next/image';

import { createT } from '@/lib/messages';
import type { Locale } from '@/lib/i18n';

export const AboutIntro = ({ locale }: { locale: Locale }) => {
  const { t } = createT(locale);

  const statsItems = [
    {
      title: t('home.about.stats.education'),
      value: t('home.about.stats.educationValue'),
    },
    {
      title: t('home.about.stats.stack'),
      value: t('home.about.stats.stackValue'),
    },
    {
      title: t('home.about.stats.highlight'),
      value: t('home.about.stats.highlightValue'),
    },
    {
      title: t('home.about.stats.focus'),
      value: t('home.about.stats.focusValue'),
    },
  ];

  return (
    <section className="section-padding bigger-container space-y-16 md:space-y-18">
      <div className="container grid items-center gap-10 md:grid-cols-2">
        <h2 className="text-4xl">{t('home.about.title')}</h2>

        <p className="text-muted-foreground md:text-lg lg:text-xl">
          {t('home.about.description')}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Image
          width={924}
          height={664}
          src="/images/homepage/about-team.webp"
          alt={t('home.about.alt1')}
          className="size-full object-cover"
        />
        <Image
          width={924}
          height={664}
          src="/images/homepage/about-award.webp"
          alt={t('home.about.alt2')}
          className="size-full object-cover dark:invert"
        />
      </div>

      <div className="container grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statsItems.map((item, index) => (
          <div key={index} className="space-y-2 text-lg">
            <h3 className="text-muted-foreground">{item.title}</h3>
            <p>{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
