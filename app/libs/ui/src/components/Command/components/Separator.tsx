import { Command as CommandPrimitive } from 'cmdk';
import { ComponentProps } from 'react';
import { cn } from '../../../utils';

export const Separator = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Separator>) => (
  <CommandPrimitive.Separator
    data-slot="command-separator"
    className={cn('bg-border -mx-1 h-px', className)}
    {...props}
  />
);
