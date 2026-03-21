import {
  Braces,
  Code2,
  Database,
  Figma,
  GitBranch,
  Globe,
  LayoutTemplate,
  type LucideIcon,
  Palette,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { createT } from '@/lib/messages';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

type SkillCategory = 'frontend' | 'design' | 'backend' | 'tools';

const SKILL_ITEMS: {
  name: string;
  category: SkillCategory;
  percent: number;
  Icon: LucideIcon;
}[] = [
  { name: 'React / Next.js', category: 'frontend', percent: 90, Icon: Code2 },
  { name: 'TypeScript', category: 'frontend', percent: 88, Icon: Braces },
  {
    name: 'HTML / CSS / Tailwind',
    category: 'frontend',
    percent: 94,
    Icon: LayoutTemplate,
  },
  { name: 'Figma / UI', category: 'design', percent: 86, Icon: Figma },
  { name: 'Design systems', category: 'design', percent: 80, Icon: Palette },
  { name: 'Laravel / PHP', category: 'backend', percent: 76, Icon: Database },
  { name: 'WordPress', category: 'backend', percent: 82, Icon: Globe },
  { name: 'Git / workflow', category: 'tools', percent: 84, Icon: GitBranch },
];

const dotGridClass =
  'pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px] opacity-40 dark:opacity-25';

export async function Skills2Section({ locale }: { locale: Locale }) {
  const { t } = createT(locale);

  return (
    <section className="hero-padding container max-w-full space-y-12 px-4 pb-16 sm:px-6 md:space-y-14 md:pb-20">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-4xl tracking-tight">{t('skillsPage.title')}</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          {t('skillsPage.subtitle')}
        </p>
      </div>

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        {SKILL_ITEMS.map(({ name, category, percent, Icon }) => (
          <div
            key={name}
            className="relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm"
          >
            <div className={dotGridClass} aria-hidden />
            <div className="relative flex gap-4 p-5 sm:gap-5 sm:p-6">
              <div
                className="bg-muted text-foreground flex size-11 shrink-0 items-center justify-center rounded-lg border sm:size-12"
                aria-hidden
              >
                <Icon className="size-5 sm:size-6" strokeWidth={1.75} />
              </div>
              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-base font-semibold leading-tight sm:text-lg">
                    {name}
                  </h2>
                  <Badge variant="secondary" className="w-fit shrink-0">
                    {t(`skillsPage.cat.${category}`)}
                  </Badge>
                </div>
                <div className="space-y-1.5">
                  <div className="text-muted-foreground flex justify-between text-xs font-medium">
                    <span>{t('skillsPage.level')}</span>
                    <span>{percent}%</span>
                  </div>
                  <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
                    <div
                      className="bg-primary h-full rounded-full transition-[width] duration-500 ease-out"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
