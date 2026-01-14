import { cva } from 'class-variance-authority';

export const comboboxStyles = cva(
  'h-auto min-h-5 w-full justify-between px-4',
  {
    variants: {
      error: {
        true: 'border-danger-500',
        false: null,
      },
      disabled: {
        true: 'cursor-not-allowed bg-transparent text-disabled-300 border-disabled-300 [&_svg]:text-disabled-300 cursor-not-allowed',
        false: null,
      },
    },
    defaultVariants: {
      error: false,
      disabled: false,
    },
  },
);
