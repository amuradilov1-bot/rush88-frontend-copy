import { cva } from 'class-variance-authority';

export const errorMessageVariants = cva(
  'w-full rounded-b-sm p-1 text-center font-bold',
  {
    variants: {
      variant: {
        default: 'bg-danger-500 text-neutral-0',
        transparent: 'bg-transparent text-danger-500',
        snackbar: 'bg-danger-500 text-neutral-0 size-fit ml-auto',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);
