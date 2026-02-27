'use client';
import * as SeparatorPrimitive from '@radix-ui/react-separator';
import { ComponentProps } from 'react';
import { cn } from '../../utils';

export const Separator = ({
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}: ComponentProps<typeof SeparatorPrimitive.Root>) => (
  <SeparatorPrimitive.Root
    data-slot="separator"
    orientation={orientation}
    decorative={decorative}
    className={cn(
      'bg-border shrink-0',
      'data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-full',
      'bg-tertiary-390 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-0.5',
      className,
    )}
    {...props}
  />
);
