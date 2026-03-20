import { AboutIntro } from '@/components/sections/about-intro';
import { CaseStudies } from '@/components/sections/case-studies';
import { Hero } from '@/components/sections/hero';
import { Logos } from '@/components/sections/logos';
import { Services } from '@/components/sections/services';
import { getLocale } from '@/lib/locale';
import { createT } from '@/lib/messages';

export default async function Home() {
  const locale = await getLocale();
  const { t } = createT(locale);

  return (
    <>
      <Hero locale={locale} subtitle={t('home.hero.subtitle')} />
    </>
  );
}
