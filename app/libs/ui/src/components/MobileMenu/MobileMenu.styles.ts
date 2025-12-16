import { cva, VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

export const mobileMenuVariants = cva(
  clsx(
    'flex items-center justify-around gap-4 shadow-lg w-fit rounded-full',
    'bg-tertiary-400 border border-disabled-300',
    'backdrop-blur-sm',
    'px-2 py-2',
  ),
  {
    variants: {
      position: {
        fixed: 'fixed bottom-0 left-1/2 -translate-x-1/2 z-50',
        sticky: 'sticky bottom-0 z-50 mx-auto',
        static: 'relative',
      },
    },
    defaultVariants: {
      position: 'static',
    },
  },
);

export const mobileMenuItemVariants = cva(
  clsx(
    'flex flex-col items-center justify-center text-white/70 hover:text-white',
    'min-w-[60px] transition-all duration-200',
    'focus:outline-none rounded-lg',
    'disabled:opacity-50 disabled:pointer-events-none',
  ),
  {
    variants: {
      centered: {
        true: clsx(
          'relative text-white',
          '[&>div]:ring-2 [&>div]:ring-green-500 [&>div]:rounded-full [&>div]:p-5',
          '[&>div]:bg-tertiary-400',
        ),
        false: '',
      },
    },
    defaultVariants: {
      centered: false,
    },
  },
);

export type MobileMenuVariantsProps = VariantProps<typeof mobileMenuVariants>;
export type MobileMenuItemVariantsProps = VariantProps<
  typeof mobileMenuItemVariants
>;
