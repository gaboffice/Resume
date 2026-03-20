import { Cta } from '@/components/sections/cta';
import { OurProcess } from '@/components/sections/our-process';
import { Services } from '@/components/sections/services-section';
import { getLocale } from '@/lib/locale';

export default async function ServicesPage() {
  const locale = await getLocale();

  return (
    <>
      <Services locale={locale} />
      <OurProcess locale={locale} />
      <Cta />
    </>
  );
}
