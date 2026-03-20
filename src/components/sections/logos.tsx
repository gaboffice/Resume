import Link from 'next/link';

import {
  Logo1,
  Logo2,
  Logo3,
  Logo4,
  Logo5,
  Logo6,
  Logo7,
  Logo8,
  Logo9,
} from '@/components/icons/logos';
import { Marquee } from '@/components/ui/marquee';
import { getLocale } from '@/lib/locale';
import { getLocalizedProjectName } from '@/lib/messages';
import { getAllProjects } from '@/lib/projects';
import { cn } from '@/lib/utils';

const logoMap = {
  Logo1,
  Logo2,
  Logo3,
  Logo4,
  Logo5,
  Logo6,
  Logo7,
  Logo8,
  Logo9,
};

export const Logos = async () => {
  const locale = await getLocale();
  const allProjects = await getAllProjects();
  const logoProjects = allProjects.slice(0, 6);

  const logos = logoProjects.map((project, index) => ({
    component: logoMap[project.logo as keyof typeof logoMap],
    href: project.url,
    label: getLocalizedProjectName(project.slug, project.name, locale),
    logoOnly: index % 2 === 0,
  }));

  return (
    <section className="section-padding mask-r-from-40% mask-r-to-100% mask-l-from-40% mask-l-to-100%">
      <Marquee pauseOnHover className="[--duration:20s] [--gap:14rem]">
        {logos.map(({ component: LogoComp, href, label, logoOnly }, idx) => {
          const external = href.startsWith('http');
          return (
            <Link
              key={idx}
              href={href}
              {...(external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              aria-label={label}
              className="flex items-center opacity-50 transition-opacity duration-300 hover:opacity-100"
            >
              <LogoComp
                className={cn('h-10')}
                wordmarkClassName={logoOnly ? 'hidden' : ''}
              />
            </Link>
          );
        })}
      </Marquee>
    </section>
  );
};
