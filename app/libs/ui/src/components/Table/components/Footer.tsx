import { ComponentProps } from 'react';

import { cn } from '../../../utils';

export const Footer = ({ className, ...props }: ComponentProps<'tfoot'>) => {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        'bg-tertiary-400 border-tertiary-300 border-t font-medium [&>tr]:last:border-b-0',
        className,
      )}
      {...props}
    />
  );
};
