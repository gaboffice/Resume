import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { getLocale } from '@/lib/locale';
import { createT } from '@/lib/messages';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { t } = createT(locale);
  return {
    title: t('careers.title'),
    description:
      locale === 'en'
        ? 'Gabriel de Oliveira Silva — open to projects and first opportunities in tech.'
        : 'Gabriel de Oliveira Silva — aberto a projetos e primeira oportunidade na área de tecnologia.',
  };
}

export default async function CareersPage() {
  const locale = await getLocale();
  const { t } = createT(locale);

  return (
    <section className="hero-padding container max-w-full space-y-12 px-4 sm:px-6 md:space-y-16">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <h1 className="text-4xl md:text-5xl">{t('careers.title')}</h1>
        <p className="text-muted-foreground text-lg">{t('careers.body')}</p>
      </div>

      <div className="relative h-[280px] w-full overflow-hidden md:h-[400px]">
        <Image
          src="/images/about/hero.webp"
          alt=""
          fill
          className="object-cover object-center grayscale"
          sizes="100vw"
          priority
        />
      </div>

      <Button size="lg" asChild>
        <Link href="/contact">{t('careers.cta')}</Link>
      </Button>
    </section>
  );
}
