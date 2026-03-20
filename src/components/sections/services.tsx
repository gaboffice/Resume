import Link from 'next/link';

import {
  BrandIdentityIcon,
  DiamondShapesIcon,
  DropletIcon,
  LogoDesignIcon,
} from '@/components/icons/service-icons';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { createT } from '@/lib/messages';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const HOME_SERVICE_KEYS = [
  { slug: 'frontend', msgKey: 'frontend' as const },
  { slug: 'fullstack', msgKey: 'fullstack' as const },
  { slug: 'sites-wordpress', msgKey: 'wordpress' as const },
  { slug: 'ui-ux', msgKey: 'uiux' as const },
];

export const Services = ({ locale }: { locale: Locale }) => {
  const { t } = createT(locale);

  const services = HOME_SERVICE_KEYS.map(({ slug, msgKey }) => ({
    slug,
    icon:
      msgKey === 'frontend'
        ? LogoDesignIcon
        : msgKey === 'fullstack'
          ? BrandIdentityIcon
          : msgKey === 'wordpress'
            ? DropletIcon
            : DiamondShapesIcon,
    title: t(`home.services.${msgKey}.title`),
    description: t(`home.services.${msgKey}.description`),
    cta: t(`home.services.${msgKey}.cta`),
  }));

  return (
    <section
      className={cn(
        'section-padding container',
        'grid gap-5 md:grid-cols-2 md:gap-x-6 md:gap-y-9',
      )}
    >
      {services.map((service, index) => {
        const Icon = service.icon;
        return (
          <Card key={index} className="bg-muted border-none">
            <CardHeader>
              <Icon className="size-9" />
            </CardHeader>

            <CardContent className="space-y-6">
              <CardTitle className="text-2xl">{service.title}</CardTitle>
              <CardDescription className="max-w-lg">
                {service.description}
              </CardDescription>
            </CardContent>
            <CardFooter>
              <Link href={`/services/${service.slug}`}>
                <Button variant="outline" size="lg">
                  {service.cta}
                </Button>
              </Link>
            </CardFooter>
          </Card>
        );
      })}
    </section>
  );
};
