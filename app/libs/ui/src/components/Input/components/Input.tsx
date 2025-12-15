'use client';

import {
  ChangeEvent,
  ComponentPropsWithRef,
  ElementType,
  ReactNode,
  useCallback,
} from 'react';

import { cn } from '../../../utils';
import { inputVariants } from './Input.styles';

type InternalInputProps<TElement extends ElementType> = {
  as?: TElement;
  acceptOnlyNumber?: boolean;
  suffixElement?: ReactNode;
  dataSlot?: string;
};

export type InputProps<TElement extends ElementType = 'input'> =
  InternalInputProps<TElement> &
    Omit<ComponentPropsWithRef<TElement>, keyof InternalInputProps<TElement>>;

export const Input = <TElement extends ElementType = 'input'>(
  props: InputProps<TElement>,
) => {
  const {
    as,
    onChange,
    dataSlot,
    suffixElement,
    disabled,
    acceptOnlyNumber,
    ...restProps
  } = props;

  const Component: ElementType = (() => {
    if (as) return as;
    return 'input';
  })();

  const displayedSuffix = (() => {
    if (suffixElement) return suffixElement;
    return undefined;
  })();

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (acceptOnlyNumber) {
        event.target.value = event.target.value.replace(/[^+,0-9]/g, '');
      }

      onChange?.(event);
    },
    [onChange, acceptOnlyNumber],
  );

  return (
    <div
      className={cn(
        'relative w-full',
        inputVariants({ error: !!props['aria-invalid'], disabled }),
      )}
    >
      <Component
        data-slot={dataSlot ?? 'input'}
        className={cn(
          'w-full',
          'focus-within:outline-none',
          'disabled:pointer-events-none',
          !!displayedSuffix && 'pr-6',
        )}
        disabled={disabled}
        onChange={handleChange}
        {...restProps}
      />

      {displayedSuffix}
    </div>
  );
};
