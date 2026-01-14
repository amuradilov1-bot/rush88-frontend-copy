'use client';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { ComponentProps, ReactNode, useId } from 'react';
import { cn } from '../../utils';
import { Checked } from '../../icons';
import { Label } from '../Label';

export const Checkbox = ({
  className,
  id: propsId,
  label,
  ...props
}: ComponentProps<typeof CheckboxPrimitive.Root> & { label?: ReactNode }) => {
  const generatedId = useId();
  const id = propsId ?? generatedId;

  return (
    <div className="group inline-flex items-center gap-2">
      <CheckboxPrimitive.Root
        id={id}
        data-slot="checkbox"
        className={cn(
          'peer size-4 shrink-0 rounded-[4px] outline-none border shadow-xs transition-shadow',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'bg-tertiary-300 border-tertiary-300 text-white',
          'data-[state=checked]:bg-primary-300 data-[state=checked]:text-white data-[state=checked]:border-primary-300',
          'focus-visible:border-tertiary-100 focus-visible:ring-tertiary-100/50 focus-visible:ring-[3px]',
          'aria-invalid:ring-danger-500/20 aria-invalid:border-danger-500',
          className,
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator
          data-slot="checkbox-indicator"
          className="grid place-content-center text-current transition-none"
        >
          <Checked className="size-3.5" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>

      {label && <Label htmlFor={id}>{label}</Label>}
    </div>
  );
};
