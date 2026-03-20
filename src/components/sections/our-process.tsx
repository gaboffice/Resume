import { Process } from './process';
import { createT } from '@/lib/messages';
import type { Locale } from '@/lib/i18n';

export const OurProcess = ({ locale }: { locale: Locale }) => {
  const { t, tProcessList } = createT(locale);
  const processSteps = tProcessList('process.ourProcess');

  return <Process title={t('servicesPage.processTitle')} steps={processSteps} />;
};
