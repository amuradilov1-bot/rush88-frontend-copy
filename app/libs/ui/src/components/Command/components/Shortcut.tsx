import { ComponentProps } from 'react';
import { cn } from '../../../utils';

export const Shortcut = ({ className, ...props }: ComponentProps<'span'>) => (
  <span
    data-slot="command-shortcut"
    className={cn('ml-auto text-xs tracking-widest', className)}
    {...props}
  />
);
