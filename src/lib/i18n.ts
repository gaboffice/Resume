export type Locale = 'pt' | 'en';

export const DEFAULT_LOCALE: Locale = 'en';

export type NavItem = { label: string; href: string };

export function getNavItems(locale: Locale): NavItem[] {
  const items: Record<Locale, NavItem[]> = {
    pt: [
      { label: 'Início', href: '/' },
      { label: 'Habilidades', href: '/services' },
      { label: 'Projetos', href: '/projects' },
      { label: 'Sobre', href: '/about' },
      { label: 'Contato', href: '/contact' },
    ],
    en: [
      { label: 'Home', href: '/' },
      { label: 'Skills', href: '/services' },
      { label: 'Projects', href: '/projects' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  };
  return items[locale];
}

export function getNavUi(locale: Locale) {
  return {
    contact: locale === 'en' ? 'Contact' : 'Contato',
    language: locale === 'en' ? 'Language' : 'Idioma',
  };
}
