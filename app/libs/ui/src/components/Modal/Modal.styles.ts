import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export const modalContainer = cva(
  clsx(
    'absolute w-full min-h-full flex items-center justify-center max-sm:items-end left-0 top-0 transition-opacity duration-300 z-50 py-2 max-sm:pb-0',
    'data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none data-[state=open]:opacity-100 data-[state=open]:pointer-events-auto',
    'overflow-y-auto',
  ),
);

export const modalOverlay = cva(
  'absolute left-0 right-0 w-full min-h-full bg-dark-500',
);

export const modalWindow = cva(
  clsx(
    'rounded-lg max-sm:rounded-b-none bg-gradient-modal p-4 sm:p-6 text-white max-w-xl relative mx-4 max-sm:mx-0 duration-300 max-sm:w-full',
    'max-sm:pb-[calc(1rem+env(safe-area-inset-bottom))]',
    'data-[state=closed]:scale-75 data-[state=open]:scale-100',
  ),
);

export const modalTitle = cva(
  'm-0 sm:text-xl text-sm font-semibold sm:pr-9 mb-3 sm:mb-5',
);

export const modalCloseButton = cva(
  'p-1 bg-tertiary-700 ml-auto absolute sm:top-6 sm:right-6 max-sm:top-4 max-sm:right-4 text-brand-text-100',
  {
    variants: {
      variant: {
        default: '',
        confirm: clsx('hidden'),
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);
