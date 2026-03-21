'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

/**
 * Marca clara (SVG branco) quando o fundo por baixo do header é escuro.
 * Hero e menu fullscreen usam `bg-foreground`: no tema claro fica escuro, no escuro fica claro.
 * Páginas internas usam fundo `background`: escuro só no tema escuro.
 */
function shouldUseWhiteLogo(
  pathname: string,
  isMenuOpen: boolean,
  isDarkTheme: boolean,
): boolean {
  if (isMenuOpen) {
    return !isDarkTheme;
  }
  if (pathname === '/') {
    return !isDarkTheme;
  }
  return isDarkTheme;
}

const Logo = ({
  className,
  isMenuOpen = false,
}: {
  className?: string;
  isMenuOpen?: boolean;
}) => {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDarkTheme = mounted && resolvedTheme === 'dark';
  const useWhite = shouldUseWhiteLogo(pathname, isMenuOpen, isDarkTheme);

  return (
    <Link
      href="/"
      className={cn(
        'relative flex h-7 w-[7.25rem] shrink-0 items-center md:h-8 md:w-[8.125rem]',
        className,
      )}
      aria-label="Gabo — início"
    >
      <Image
        src={
          useWhite
            ? '/brand/gabo-logo-white.svg'
            : '/brand/gabo-logo-black.svg'
        }
        alt=""
        width={140}
        height={39}
        className="h-full w-auto object-contain object-left"
        unoptimized
        priority
      />
    </Link>
  );
};

export default Logo;
