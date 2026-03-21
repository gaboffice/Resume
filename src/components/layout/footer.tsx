'use client';

import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';
import { useLocale } from '@/components/providers/locale-provider';
import { useCurrentTime } from '@/hooks/use-current-time';
import { getNavItems, type Locale } from '@/lib/i18n';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';

const AVATAR_IMAGE =
  'https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar/cool-dude.jpg';

function footerCopy(locale: Locale) {
  if (locale === 'en') {
    return {
      personalMessage:
        "I'm passionate about building clear, fast web experiences. If you have a project in mind, I'd love to hear from you.",
      ctaText: 'Get in touch',
      navTitle: 'Site',
      socialTitle: 'Social',
      contactTitle: 'Contact',
      copyright: `© ${new Date().getFullYear()} Gabriel de Oliveira Silva. All rights reserved.`,
      terms: 'Terms and conditions',
      privacy: 'Privacy policy',
    };
  }
  return {
    personalMessage:
      'Gosto de criar experiências web claras e performáticas. Se tiver um projeto em mente, fico feliz em conversar.',
    ctaText: 'Entrar em contato',
    navTitle: 'Site',
    socialTitle: 'Redes',
    contactTitle: 'Contato',
    copyright: `© ${new Date().getFullYear()} Gabriel de Oliveira Silva. Todos os direitos reservados.`,
    terms: 'Termos e condições',
    privacy: 'Política de privacidade',
  };
}

const Footer = ({ className }: { className?: string }) => {
  const { locale } = useLocale();
  const { currentTime, currentLocation } = useCurrentTime();
  const navItems = getNavItems(locale);
  const copy = footerCopy(locale);

  const linkClass =
    'border-b border-transparent text-background/80 transition-all duration-300 ease-in-out hover:border-background/50 hover:text-background';
  const headingClass =
    'mb-4 text-sm font-medium tracking-wider text-background/90 uppercase';
  const bottomLinkClass =
    'text-sm text-background/75 transition-colors hover:text-background';

  return (
    <footer className={cn('shrink-0 bg-background', className)}>
      <section className="pt-2 pb-8 md:pt-3 md:pb-10 lg:pb-12">
        <div className="site-frame-gutter-x mb-4 md:mb-5">
          <div className="mx-auto max-w-7xl rounded-lg border border-background/20 bg-foreground p-6 text-background shadow-lg sm:p-8 md:p-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
              <div className="lg:col-span-1">
                <div className="mb-4 flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={AVATAR_IMAGE}
                    alt=""
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <h3 className="text-2xl font-medium">
                    {locale === 'en' ? "Let's chat" : 'Vamos conversar'}
                  </h3>
                </div>
                <p className="mb-6 text-sm leading-relaxed text-background/85">
                  {copy.personalMessage}
                </p>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'default' }),
                    'border-background/45 bg-transparent !text-background hover:bg-background/15 hover:!text-background',
                  )}
                >
                  {copy.ctaText}
                </Link>
              </div>

              <div>
                <h3 className={headingClass}>{copy.navTitle}</h3>
                <ul className="space-y-3">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className={headingClass}>{copy.socialTitle}</h3>
                <ul className="space-y-3">
                  {SOCIAL_LINKS.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className={headingClass}>{copy.contactTitle}</h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className={cn(linkClass, 'break-all')}
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </li>
                  <li className="text-background/75">
                    {currentTime} · {currentLocation}
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/25 pt-8 md:flex-row">
              <p className="text-sm text-background/70">{copy.copyright}</p>
              <div className="flex gap-4">
                <a href="#" className={bottomLinkClass}>
                  {copy.terms}
                </a>
                <a href="#" className={bottomLinkClass}>
                  {copy.privacy}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
