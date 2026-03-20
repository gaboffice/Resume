import Link from 'next/link';

import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link
      href="/"
      className={cn(
        'font-display text-xl tracking-tight md:text-2xl',
        className,
      )}
    >
      Gabriel Silva
    </Link>
  );
};

export default Logo;
