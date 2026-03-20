'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useTranslations } from '@/components/providers/locale-provider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const Cta = () => {
  const { t } = useTranslations();

  return (
    <section className={cn('section-padding container space-y-10')}>
      <h2 className="text-4xl">{t('cta.title')}</h2>

      <Button
        variant="outline"
        size="lg"
        className="h-12 gap-4 ps-1 pe-4"
        asChild
      >
        <Link href="/contact">
          <div className="flex items-center gap-1">
            <Image
              src="/images/about/avatar-1.webp"
              alt=""
              width={38}
              height={38}
              className="object-cover"
            />
            <Image
              src="/images/about/avatar-2.webp"
              alt=""
              width={38}
              height={38}
              className="object-cover"
            />
          </div>
          <span>{t('cta.button')}</span>
        </Link>
      </Button>
    </section>
  );
};
