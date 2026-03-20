'use client';

import { useLocale } from '@/components/providers/locale-provider';
import { getNavUi } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function LanguageToggle({
  onDark,
}: {
  /** Navbar sobre o hero escuro (texto claro). */
  onDark?: boolean;
}) {
  const { locale, setLocale } = useLocale();
  const ui = getNavUi(locale);

  return (
    <div
      role="group"
      aria-label={ui.language}
      className={cn(
        'inline-flex w-fit shrink-0 items-stretch gap-0.5 rounded-lg border p-1 text-xs font-medium leading-none',
        onDark
          ? 'border-background/35 bg-background/10 text-background'
          : 'border-border bg-background/80 text-foreground backdrop-blur-sm',
      )}
    >
      <button
        type="button"
        onClick={() => setLocale('pt')}
        className={cn(
          'min-h-8 min-w-[2.25rem] rounded-md px-2.5 py-1.5 transition-colors',
          locale === 'pt'
            ? onDark
              ? 'bg-background/25 text-background'
              : 'bg-muted text-foreground'
            : 'hover:bg-muted/50',
        )}
      >
        PT
      </button>
      <button
        type="button"
        onClick={() => setLocale('en')}
        className={cn(
          'min-h-8 min-w-[2.25rem] rounded-md px-2.5 py-1.5 transition-colors',
          locale === 'en'
            ? onDark
              ? 'bg-background/25 text-background'
              : 'bg-muted text-foreground'
            : 'hover:bg-muted/50',
        )}
      >
        EN
      </button>
    </div>
  );
}
