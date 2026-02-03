'use client';

import { ComponentProps } from 'react';

import { cn } from '../../../utils';
import { inputOTPSeparatorVariants } from './Separator.styles';

export type InputOTPSeparatorProps = ComponentProps<'div'>;

export const Separator = ({ className, ...props }: InputOTPSeparatorProps) => (
  <div
    data-slot="input-otp-separator"
    role="separator"
    className={cn(inputOTPSeparatorVariants(), className)}
    {...props}
  >
    <span className="px-1">-</span>
  </div>
);
