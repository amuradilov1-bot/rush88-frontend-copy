import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

const baseInputStyles = clsx(
  'border-1 border-tertiary-700 rounded-sm bg-tertiary-700 text-white font-medium',
  '[&:has([data-slot=input-group-control])]:pl-1',
  '[&:not(:has([data-slot=input-group-control]))]:px-4',
  '[&:not(:has([data-slot=input-group-control]))]:py-3',
  'hover:border-tertiary-300 focus-within:transparent focus-within:hover:transparent',
  'focus-within:shadow-input-focus focus-within:outline-none',
  'flex flex-nowrap',
  'relative w-full h-9 sm:h-10.5 ',
);

export const inputContainerVariants = cva('flex w-full relative');

export const inputVariants = cva('', {
  variants: {
    variant: {
      default: baseInputStyles,
      auth: clsx(baseInputStyles, 'bg-black-700 items-center justify-start'),
    },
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
    variant: 'default',
    error: false,
    disabled: false,
  },
});

export const inputElementVariants = cva('', {
  variants: {
    variant: {
      default: 'w-full focus-within:outline-none disabled:pointer-events-none',
      auth: clsx(
        'w-full focus-within:outline-none disabled:pointer-events-none',
        'flex-1 bg-transparent',
        'focus:outline-none focus-visible:outline-none',
        'text-neutral-0 placeholder:text-brand-text-100 outline-none',
      ),
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const inputPrefixVariants = cva('', {
  variants: {
    variant: {
      default: 'flex items-center',
      auth: 'flex items-center mr-2',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});
