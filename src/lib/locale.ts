import { cookies } from 'next/headers';

import { type Locale, DEFAULT_LOCALE } from '@/lib/i18n';

const COOKIE_NAME = 'NEXT_LOCALE';

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  if (value === 'en' || value === 'pt') {
    return value;
  }
  return DEFAULT_LOCALE;
}
