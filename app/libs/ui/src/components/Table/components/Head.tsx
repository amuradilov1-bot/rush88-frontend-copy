import { ComponentProps } from 'react';

import { cn } from '../../../utils';

export const Head = ({ className, ...props }: ComponentProps<'th'>) => {
  return (
    <th
      data-slot="table-head"
      className={cn(
        'h-10 whitespace-nowrap px-4 py-3 text-left align-middle font-semibold text-tertiary-300 [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
        className,
      )}
      {...props}
    />
  );
};
