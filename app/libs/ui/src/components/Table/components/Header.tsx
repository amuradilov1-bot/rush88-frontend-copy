import { ComponentProps } from 'react';

import { cn } from '../../../utils';

export const Header = ({ className, ...props }: ComponentProps<'thead'>) => {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        'bg-transparent text-tertiary-100 [&_tr]:border-b [&_tr]:border-tertiary-400 [&_tr]:hover:!bg-transparent',
        className,
      )}
      {...props}
    />
  );
};
