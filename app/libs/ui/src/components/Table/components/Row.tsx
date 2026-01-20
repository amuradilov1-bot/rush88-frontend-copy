import { ComponentProps } from 'react';

import { cn } from '../../../utils';

export const Row = ({ className, ...props }: ComponentProps<'tr'>) => {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        'border-none transition-colors hover:bg-tertiary-300 data-[state=selected]:bg-tertiary-300',
        className,
      )}
      {...props}
    />
  );
};
