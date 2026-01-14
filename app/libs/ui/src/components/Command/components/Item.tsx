import { Command as CommandPrimitive } from 'cmdk';
import { ComponentProps } from 'react';
import { cn } from '../../../utils';

export const Item = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Item>) => (
  <CommandPrimitive.Item
    data-slot="command-item"
    className={cn(
      'relative flex cursor-default items-center gap-2 px-2.5 py-3 text-sm font-semibold outline-hidden select-none',
      'bg-tertiary-400 text-white not-last:border-b-2 border-tertiary-300',
      'data-[selected=true]:bg-tertiary-500 data-[selected=true]:text-white',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 ',
      "[&_svg:not([class*='text-'])]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      className,
    )}
    {...props}
  />
);
