import { ComponentProps } from 'react';
import { cn } from '../../../utils';

export const Header = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    data-slot="dialog-header"
    className={cn('flex flex-col gap-2 text-center', className)}
    {...props}
  />
);
