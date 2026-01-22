import { Command as CommandPrimitive } from 'cmdk';
import { ComponentProps } from 'react';

export const Empty = (props: ComponentProps<typeof CommandPrimitive.Empty>) => (
  <CommandPrimitive.Empty
    data-slot="command-empty"
    className="bg-tertiary-300 py-6 text-center text-sm text-white"
    {...props}
  />
);
