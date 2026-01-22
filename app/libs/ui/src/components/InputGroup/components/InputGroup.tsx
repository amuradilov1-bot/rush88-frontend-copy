'use client';

import type { ComponentProps } from 'react';
import { cn } from '../../../utils';
import { InputProps } from '../../Input';
import { inputGroupVariants } from './InputGroup.styles';

// Taken from https://ui.shadcn.com/docs/components/input-group

export type InputGroupProps = ComponentProps<'div'> & {
  variant?: InputProps['variant'];
};

export const InputGroup = ({
  className,
  variant = 'default',
  ...props
}: InputGroupProps) => {
  return (
    <div
      data-slot="input-group"
      data-variant={variant}
      role="group"
      className={cn(inputGroupVariants({ variant }), className)}
      {...props}
    />
  );
};
