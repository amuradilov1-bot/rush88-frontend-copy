import { ComponentProps } from 'react';
import { Command as CommandPrimitive } from 'cmdk';
import { cn } from '../../../utils';

export const List = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.List>) => (
  <CommandPrimitive.List
    data-slot="command-list"
    className={cn(
      'max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto rounded-md border-1 border-tertiary-300',
      className,
    )}
    {...props}
  />
);
