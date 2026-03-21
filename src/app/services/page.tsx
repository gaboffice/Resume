import { Skills2Section } from '@/components/sections/skills2-section';
import { getLocale } from '@/lib/locale';

export default async function ServicesPage() {
  const locale = await getLocale();

  return <Skills2Section locale={locale} />;
}
