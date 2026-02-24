'use client';

import { useScrollOverflow } from '@rush88/hooks';
import { cn } from '@rush88/ui';

export const ScrollOverflowContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { scrollRef, canScrollLeft, canScrollRight } = useScrollOverflow();

  const shadowBase =
    'bg-gradient-backdrop-dark pointer-events-none absolute top-0 z-1 h-full w-6 transition-opacity duration-200 ease-out md:hidden';

  return (
    <div className={cn('relative', className)}>
      <div
        className={cn(
          shadowBase,
          'right-0',
          canScrollRight ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        className={cn(
          shadowBase,
          'left-0 rotate-180',
          canScrollLeft ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div ref={scrollRef} className="no-scrollbar overflow-x-auto">
        {children}
      </div>
    </div>
  );
};
