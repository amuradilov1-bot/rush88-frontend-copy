import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export const inputVariants = cva(
  clsx(
    'border-1 border-tertiary-700 rounded-sm bg-tertiary-700 text-white px-4 py-3 font-medium',
    'hover:border-tertiary-300 focus-within:border-primary-600 focus-within:hover:border-primary-600',
    'focus-within:shadow-input-focus focus-within:outline-none',
    'flex flex-nowrap',
  ),
  {
    variants: {
      error: {
        true: 'border-danger-500 hover:border-danger-500 rounded-b-none',
        false: null,
      },
      disabled: {
        true: 'bg-tertiary-500 border-tertiary-500 hover:border-tertiary-500 text-tertiary-100 cursor-not-allowed',
        false: null,
      },
    },
    defaultVariants: {
      error: false,
      disabled: false,
    },
  },
);
