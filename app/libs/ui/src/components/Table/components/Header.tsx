import { ComponentProps } from 'react';

import { cn } from '../../../utils';

export const Header = ({ className, ...props }: ComponentProps<'thead'>) => {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        'text-tertiary-100 [&_tr]:border-tertiary-400 bg-transparent [&_tr]:border-b [&_tr]:hover:!bg-transparent',
        className,
      )}
      {...props}
    />
  );
};
