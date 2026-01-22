'use client';

import { ComponentProps, ComponentPropsWithRef, useId, useState } from 'react';
import { cn } from '../../utils';

import { Popover } from '../Popover';
import { Label } from '../Label';
import { Button } from '../Button';
import { ChevronDown } from '../../icons';
import { Command } from '../Command';
import { Checkbox } from '../Checkbox';
import { inputVariants } from '../Input';
import { textVariants } from '../Text';

type Option = {
  label: string;
  value: string;
};

export type ComboboxProps = ComponentProps<'div'> & {
  label?: string;
  selectedItemsLabel?: string;
  emptyListLabel?: string;
  placeholder?: string;
  options?: Option[];
  onChange?: (value: Option['value'][]) => void;
  value?: Option['value'][];
  disabled?: boolean;
  triggerProps?: Omit<ComponentPropsWithRef<typeof Button>, 'disabled' | 'id'>;
};

export const Combobox = ({
  label,
  options,
  value,
  onChange,
  className,
  placeholder,
  disabled,
  triggerProps,
  selectedItemsLabel,
  emptyListLabel,
  ...props
}: ComboboxProps) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [internalValues, setInternalValues] = useState<Option['value'][]>(
    value ?? [],
  );

  const selectedValues = value ?? internalValues;

  const handleToggleItemSelection = (val: string) => {
    const exists = selectedValues?.includes(val);
    const next = exists
      ? selectedValues.filter(v => v !== val)
      : [...selectedValues, val];

    if (value === undefined) {
      setInternalValues(next);
    }

    onChange?.(next);
  };

  return (
    <div className={cn('flex w-full flex-col space-y-2', className)} {...props}>
      <Popover.Root open={open} onOpenChange={setOpen}>
        {label && <Label htmlFor={id}>{label}</Label>}

        <Popover.Trigger asChild disabled={disabled}>
          <Button
            id={id}
            variant="ghost"
            role="combobox"
            aria-expanded={open}
            className={cn(
              textVariants({ variant: 'bodySm' }),
              inputVariants({ error: !!props['aria-invalid'], disabled }),
              'flex w-full items-center justify-between',
              open && 'rounded-b-none',
              selectedValues.length === 0 && 'text-neutral-0',
              className,
            )}
            {...triggerProps}
            disabled={disabled}
          >
            {selectedValues.length > 0 ? (
              <span>{selectedItemsLabel ?? selectedValues.length}</span>
            ) : (
              <span>{placeholder}</span>
            )}

            <ChevronDown
              aria-hidden="true"
              className="text-tertiary-300 h-4 w-4 shrink-0"
            />
          </Button>
        </Popover.Trigger>

        <Popover.Content className="w-(--radix-popper-anchor-width) p-0">
          <Command.Root>
            <Command.List>
              <Command.Empty>{emptyListLabel}</Command.Empty>

              <Command.Group>
                {options?.map(option => {
                  const optionValue = String(option.value);
                  const isSelected = selectedValues.includes(optionValue);

                  return (
                    <Command.Item
                      key={optionValue}
                      value={optionValue}
                      onSelect={handleToggleItemSelection}
                    >
                      <span className="truncate">{option.label}</span>

                      <Checkbox className="ml-auto" checked={isSelected} />
                    </Command.Item>
                  );
                })}
              </Command.Group>
            </Command.List>
          </Command.Root>
        </Popover.Content>
      </Popover.Root>
    </div>
  );
};
