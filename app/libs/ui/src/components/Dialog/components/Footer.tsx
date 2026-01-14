import { ComponentProps } from 'react';
import { cn } from '../../../utils';

export const Footer = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    data-slot="dialog-footer"
    className={cn('flex flex-col-reverse gap-2', className)}
    {...props}
  />
);
