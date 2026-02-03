'use client';

import { ComponentProps, useContext } from 'react';
import { OTPInputContext } from 'input-otp';

import { cn } from '../../../utils';
import { inputOTPSlotVariants, inputOTPCaretVariants } from './Slot.styles';

export type InputOTPSlotProps = ComponentProps<'div'> & {
  index: number;
  error?: boolean;
};

export const Slot = ({
  index,
  className,
  error,
  ...props
}: InputOTPSlotProps) => {
  const inputOTPContext = useContext(OTPInputContext);
  const slot = inputOTPContext.slots[index];

  if (!slot) return null;

  const { char, hasFakeCaret, isActive } = slot;

  return (
    <div
      data-slot="input-otp-slot"
      className={cn(
        inputOTPSlotVariants({ active: isActive, error }),
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className={cn(inputOTPCaretVariants())}>
          <div className="animate-caret-blink h-5 w-px bg-white duration-1000" />
        </div>
      )}
    </div>
  );
};
