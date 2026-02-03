'use client';

import { ComponentProps } from 'react';
import { OTPInput } from 'input-otp';

import { cn } from '../../../utils';
import { inputOTPContainerVariants } from './Root.styles';

export type InputOTPRootProps = ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
};

export const Root = ({
  className,
  containerClassName,
  ...props
}: InputOTPRootProps) => (
  <OTPInput
    data-slot="input-otp"
    containerClassName={cn(inputOTPContainerVariants(), containerClassName)}
    className={cn('disabled:cursor-not-allowed', className)}
    {...props}
  />
);
