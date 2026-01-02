'use client';

import * as SelectPrimitive from '@radix-ui/react-select';
import { ComponentPropsWithRef } from 'react';
import { cn } from '../../utils';
import { inputVariants } from '../Input';
import { textVariants } from '../Text';
import { ChevronDown } from '../../icons';

const SelectValue = SelectPrimitive.Value;

const SelectRoot = (
  props: ComponentPropsWithRef<typeof SelectPrimitive.Root>,
) => <SelectPrimitive.Root data-slot="select" {...props} />;

type SelectTriggerProps = ComponentPropsWithRef<
  typeof SelectPrimitive.Trigger
> & { disabled?: boolean };

const SelectTrigger = ({
  className,
  children,
  disabled,
  ...props
}: SelectTriggerProps) => (
  <SelectPrimitive.Trigger
    className={cn(
      textVariants({ variant: 'bodySm' }),
      inputVariants({ error: !!props['aria-invalid'], disabled }),
      'data-[placeholder]:text-neutral-0',
      'flex w-full items-center justify-between data-[state=open]:rounded-b-none',
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 text-tertiary-300" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
);

const SelectContent = ({
  className,
  children,
  position = 'popper',
  ...props
}: ComponentPropsWithRef<typeof SelectPrimitive.Content>) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      className={cn(
        'rounded-sm rounded-t-none border-none border-tertiary-700 bg-tertiary-700',
        'relative z-50 max-h-[--radix-select-content-available-height] min-w-full origin-[--radix-select-content-transform-origin] overflow-x-hidden overflow-y-auto',
        'data-[side=bottom]:translate-y-0 data-[side=left]:-translate-x-0 data-[side=right]:translate-x-0 data-[side=top]:-translate-y-0',
        className,
      )}
      position={position}
      {...props}
    >
      <SelectPrimitive.Viewport className="h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]">
        {children}
      </SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
);

const SelectItem = ({
  className,
  children,
  ...props
}: ComponentPropsWithRef<typeof SelectPrimitive.Item>) => (
  <SelectPrimitive.Item
    data-slot="select-item"
    className={cn(
      textVariants({ variant: 'bodySm' }),
      'text-neutral-500 relative flex w-full cursor-default items-center px-4 py-2 outline-none select-none',
      'focus:bg-tertiary-500 active:bg-tertiary-400 focus:text-neutral-0',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className,
    )}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
);

type SelectOption = {
  label: string;
  value: string;
};

export type SelectProps = ComponentPropsWithRef<typeof SelectPrimitive.Root> & {
  options: SelectOption[];
  placeholder?: string;
  triggerProps?: Omit<SelectTriggerProps, 'disabled'>;
};

export const Select = ({
  options,
  placeholder,
  triggerProps,
  ...props
}: SelectProps) => {
  return (
    <SelectRoot {...props}>
      <SelectTrigger {...triggerProps} disabled={props.disabled}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent>
        {options.map(option => (
          <SelectItem value={option.value} key={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  );
};
