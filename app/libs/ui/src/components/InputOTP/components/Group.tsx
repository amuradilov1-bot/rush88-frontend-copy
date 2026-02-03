'use client';

import { ComponentProps } from 'react';

import { cn } from '../../../utils';
import { inputOTPGroupVariants } from './Group.styles';

export type InputOTPGroupProps = ComponentProps<'div'>;

export const Group = ({ className, ...props }: InputOTPGroupProps) => (
  <div
    data-slot="input-otp-group"
    className={cn(inputOTPGroupVariants(), className)}
    {...props}
  />
);
