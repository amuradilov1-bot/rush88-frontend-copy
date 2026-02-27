'use client';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { ComponentProps } from 'react';
import { cn } from '../../utils';

export const Switch = ({
  className,
  ...props
}: ComponentProps<typeof SwitchPrimitive.Root>) => (
  <SwitchPrimitive.Root
    data-slot="switch"
    className={cn(
      'peer inline-flex h-5 w-8 shrink-0 cursor-pointer items-center rounded-full transition-colors',
      'bg-tertiary-470 p-0.5 disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb
      className={cn(
        'pointer-events-none block h-4 w-4 rounded-full bg-white shadow-lg transition-transform',
        'data-[state=unchecked]:bg-brand-text-100 data-[state=unchecked]:translate-x-0',
        'data-[state=checked]:bg-primary-1400 data-[state=checked]:translate-x-3',
      )}
    />
  </SwitchPrimitive.Root>
);
