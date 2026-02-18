import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export const tabsTriggerStyles = cva(
  clsx(
    'flex flex-col items-center justify-center relative [&_*]:z-1 text-neutral-0/67 transition-colors data-[state=active]:text-white border-transparent',
  ),
  {
    variants: {
      variant: {
        default:
          '[&_svg]:hidden data-[state=active]:bg-tertiary-350 font-semibold sm:text-sm text-xs px-3 sm:px-4 py-2 sm:py-3',
        image:
          'text-body-xs sm:text-base border-b-2 px-2 py-0.5 sm:px-2.5 sm:py-5 font-bold bg-transparent data-[state=active]:[&>svg]:text-primary-100 sm:[&_svg]:mb-2 [&_svg]:mb-0.5 sm:[&_svg]:w-7 sm:[&_svg]:h-7 [&_svg]:w-5 [&_svg]:h-5 data-[state=active]:border-primary-350 before:transition-opacity before:content-[""] before:pointer-events-none before:h-10 sm:before:h-15 before:opacity-0 before:bg-gradient-primary-120 before:absolute before:bottom-0 before:left-0 before:w-full data-[state=active]:before:opacity-28 before:z-0',
        dark: 'data-[state=active]:bg-tertiary-700 text-body-sm font-semibold px-6 py-0.5 min-h-9',
        theme:
          'data-[state=active]:bg-gradient-primary-100 text-body-sm font-semibold px-6 py-0.5 min-h-9',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export const tabsListStyles = cva('flex', {
  variants: {
    variant: {
      default: '',
      image:
        'px-3 overflow-x-auto no-scrollbar shadow-[var(--shadow-inset-bottom-tertiary)]',
      dark: '',
      theme: '',
    },
    direction: {
      horizontal: '',
      vertical: 'flex-col',
    },
  },
});
