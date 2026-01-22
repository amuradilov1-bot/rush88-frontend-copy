import { cn } from '../../utils';
import { buttonVariants, type Button } from '../Button';
import type { ComponentProps } from 'react';
import { ChevronLeft, ChevronRight } from '../../icons';

const Root = ({ className, ...props }: ComponentProps<'nav'>) => (
  <nav
    role="navigation"
    aria-label="pagination"
    data-slot="pagination"
    className={cn('mx-auto flex w-full justify-center', className)}
    {...props}
  />
);

const Content = ({ className, ...props }: ComponentProps<'ul'>) => (
  <ul
    data-slot="pagination-content"
    className={cn('flex flex-row items-center gap-1', className)}
    {...props}
  />
);

const Item = ({ ...props }: ComponentProps<'li'>) => (
  <li data-slot="pagination-item" {...props} />
);

type LinkProps = {
  isActive?: boolean;
} & Pick<ComponentProps<typeof Button>, 'size'> &
  ComponentProps<'a'>;

const Link = ({
  className,
  isActive,
  size = 'md',
  children,
  ...props
}: LinkProps) => (
  <a
    aria-current={isActive ? 'page' : undefined}
    data-slot="pagination-link"
    data-active={isActive}
    className={cn(
      buttonVariants({
        variant: 'transparent',
        size,
      }),
      isActive && 'text-primary-300',
      'hover:bg-primary-300 transition-colors hover:text-white',
      className,
    )}
    {...props}
  >
    {children}
  </a>
);

const Previous = ({ className, ...props }: ComponentProps<typeof Link>) => {
  return (
    <Link
      aria-label="Go to previous page"
      size="md"
      className={cn('flex justify-center gap-1 px-4 py-4', className)}
      {...props}
    >
      <ChevronLeft className="size-4" />
    </Link>
  );
};

const Next = ({ className, ...props }: ComponentProps<typeof Link>) => {
  return (
    <Link
      aria-label="Go to next page"
      size="md"
      className={cn('flex justify-center gap-1 px-4 py-4', className)}
      {...props}
    >
      <ChevronRight className="size-4" />
    </Link>
  );
};

const Ellipsis = ({ className, ...props }: ComponentProps<'span'>) => {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <span className="text-white">...</span>
      <span className="sr-only">More pages</span>
    </span>
  );
};

export const Pagination = {
  Root,
  Content,
  Item,
  Link,
  Previous,
  Next,
  Ellipsis,
};
