import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export const modalContainer = cva('fixed inset-0 overflow-y-auto z-50');

export const modalCenterWrapper = cva(
  'flex min-h-full items-center justify-center py-2 max-sm:items-end max-sm:pb-0',
);

export const modalOverlay = cva('fixed inset-0 bg-dark-500');

export const modalWindow = cva(
  clsx(
    'rounded-lg max-sm:rounded-b-none bg-gradient-modal p-4 sm:p-6 text-white max-w-xl relative mx-4 max-sm:mx-0 max-sm:w-full',
    'max-sm:pb-[calc(1rem+env(safe-area-inset-bottom))]',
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
