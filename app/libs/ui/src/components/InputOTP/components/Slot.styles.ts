import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export const inputOTPSlotVariants = cva(
  clsx(
    'relative flex h-10 sm:h-14.5 w-10 sm:w-14.5 items-center justify-center',
    'border-1 border-brand-border-100 bg-transparent',
    'text-lg font-medium text-secondary',
    'transition-all rounded-lg',
  ),
  {
    variants: {
      active: {
        true: 'z-10 ring-2 ring-primary-600 ring-offset-0',
        false: null,
      },
      error: {
        true: 'border-danger-500',
        false: null,
      },
    },
    defaultVariants: {
      active: false,
      error: false,
    },
  },
);

export const inputOTPCaretVariants = cva(
  'pointer-events-none absolute inset-0 flex items-center justify-center',
);
