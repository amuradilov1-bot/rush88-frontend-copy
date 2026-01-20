import { ComponentProps } from 'react';

import { cn } from '../../../utils';

export const Caption = ({ className, ...props }: ComponentProps<'caption'>) => {
  return (
    <caption
      data-slot="table-caption"
      className={cn('text-neutral-700 mt-4 text-sm', className)}
      {...props}
    />
  );
};
