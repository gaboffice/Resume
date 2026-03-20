import Image from 'next/image';

import { Cta } from '@/components/sections/cta';
import { Card } from '@/components/ui/card';
import { getLocale } from '@/lib/locale';
import { createT } from '@/lib/messages';

export default async function AboutPage() {
  const locale = await getLocale();
  const { t, tList } = createT(locale);

  const jobBullets = tList('about.jobBullets');
  const freelanceBullets = tList('about.freelanceBullets');
  const volBullets = tList('about.volBullets');

  return (
    <>
      <section className="hero-padding space-y-18 md:space-y-20 lg:space-y-26">
        <h1 className="container px-4 text-center text-5xl sm:text-6xl lg:text-7xl">
          Gabriel de Oliveira Silva
        </h1>

        <div className="bigger-container px-0 sm:px-4">
          <div className="relative h-[335px] w-full overflow-hidden md:h-[450px] lg:h-[900px]">
            <Image
              src="/images/about/hero.webp"
              alt=""
              fill
              className="object-cover object-top grayscale"
              sizes="100vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section-padding container max-w-full grid gap-10 px-4 sm:px-6 md:grid-cols-2">
        <h2 className="text-4xl">{t('about.presentation')}</h2>
        <div className="text-muted-foreground space-y-8 text-lg md:space-y-10">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p3')}</p>
          <p className="text-foreground font-medium">{t('about.thanks')}</p>
        </div>
      </section>

      <section className="section-padding container max-w-full space-y-10 px-4 sm:px-6">
        <h2 className="text-4xl">{t('about.education')}</h2>
        <ul className="text-muted-foreground list-inside list-disc space-y-4 text-lg">
          <li>{t('about.edu1')}</li>
          <li>{t('about.edu2')}</li>
          <li>{t('about.edu3')}</li>
        </ul>
      </section>

      <section className="section-padding container max-w-full space-y-10 px-4 sm:px-6">
        <h2 className="text-4xl">{t('about.experience')}</h2>
        <div className="text-muted-foreground space-y-10 text-lg">
          <div>
            <h3 className="text-foreground mb-2 text-xl">{t('about.jobTitle')}</h3>
            <p className="mb-2">
              <strong className="text-foreground">{t('about.role')}</strong>{' '}
              {t('about.roleValue')}
            </p>
            <p className="mb-2">
              <strong className="text-foreground">{t('about.period')}</strong>{' '}
              {t('about.periodValue')}
            </p>
            <ul className="list-inside list-disc space-y-2">
              {jobBullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-foreground mb-2 text-xl">
              {t('about.freelanceTitle')}
            </h3>
            <p className="mb-2">
              <strong className="text-foreground">
                {t('about.freelancePeriod')}
              </strong>{' '}
              {t('about.freelancePeriodValue')}
            </p>
            <ul className="list-inside list-disc space-y-2">
              {freelanceBullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding container max-w-full space-y-10 px-4 sm:px-6">
        <h2 className="text-4xl">{t('about.volunteer')}</h2>
        <div className="text-muted-foreground space-y-4 text-lg">
          <p>
            <strong className="text-foreground">{t('about.volPeriod')}</strong>{' '}
            {t('about.volPeriodValue')}
          </p>
          <ul className="list-inside list-disc space-y-2">
            {volBullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding container max-w-full space-y-16 px-4 sm:px-6 md:space-y-18">
        <h2 className="text-4xl">{t('about.certificates')}</h2>

        <div className="grid gap-x-6 gap-y-8 md:grid-cols-2">
          <Card className="bg-muted flex flex-col gap-5 overflow-hidden border-none p-0">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/certificates/certificado-oba-2023.png"
                alt={t('about.obaAlt')}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col gap-2 px-6 pb-6">
              <h3 className="text-lg">{t('about.obaTitle')}</h3>
              <p className="text-muted-foreground text-sm">{t('about.obaBody')}</p>
            </div>
          </Card>

          <Card className="bg-muted flex flex-col justify-between gap-5 border-none p-6 md:min-h-[280px]">
            <div className="flex flex-col gap-2">
              <h3 className="text-lg">{t('about.ebacTitle')}</h3>
              <p className="text-muted-foreground text-sm">{t('about.ebacBody1')}</p>
            </div>
            <p className="text-muted-foreground text-xs">{t('about.ebacBody2')}</p>
          </Card>
        </div>
      </section>

      <Cta />
    </>
  );
}
