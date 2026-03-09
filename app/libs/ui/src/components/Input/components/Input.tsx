'use client';

import {
  ChangeEvent,
  ComponentPropsWithRef,
  ElementType,
  ReactNode,
  useCallback,
} from 'react';

import { cn } from '../../../utils';
import {
  inputElementVariants,
  inputContainerVariants,
  inputPrefixVariants,
  inputVariants,
} from './Input.styles';

type InternalInputProps<TElement extends ElementType> = {
  as?: TElement;
  acceptOnlyNumber?: boolean;
  variant?: 'default' | 'auth';
  suffixElement?: ReactNode;
  prefixElement?: ReactNode;
  dataSlot?: string;
  containerClassName?: string;
  inputContainerClassName?: string;
  inputClassName?: string;
  prefixClassName?: string;
  suffixClassName?: string;
  'data-testid'?: string;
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
    variant = 'default',
    suffixElement,
    prefixElement,
    disabled,
    acceptOnlyNumber,
    containerClassName,
    inputContainerClassName,
    inputClassName,
    prefixClassName,
    suffixClassName,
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

  const displayedPrefix = (() => {
    if (prefixElement) return prefixElement;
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
    <div className={cn(inputContainerVariants(), containerClassName)}>
      <div
        className={cn(
          inputVariants({ variant, error: !!props['aria-invalid'], disabled }),
          inputContainerClassName,
        )}
      >
        {displayedPrefix && (
          <div
            className={cn(
              inputPrefixVariants({ variant }),
              prefixClassName ?? '',
            )}
          >
            {displayedPrefix}
          </div>
        )}

        <Component
          data-slot={dataSlot ?? 'input'}
          className={cn(inputElementVariants({ variant }), inputClassName)}
          disabled={disabled}
          onChange={handleChange}
          {...restProps}
        />
      </div>
      {displayedSuffix && (
        <div className={cn(suffixClassName ?? '')}>{displayedSuffix}</div>
      )}
    </div>
  );
};
