import { cva, VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

export const buttonVariants = cva(
  clsx(
    'flex items-center justify-center shrink-0 transition-all text-white',
    'disabled:pointer-events-none',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ),
  {
    variants: {
      variant: {
        primary: clsx(
          'bg-gradient-primary-100 rounded-sm',
          'active:bg-gradient-primary-200',
          'hover:bg-gradient-primary-300',
        ),
        secondary: clsx(
          'bg-gradient-secondary-100 rounded-sm',
          'active:bg-gradient-secondary-200',
          'hover:bg-gradient-secondary-300',
        ),
        tertiary: clsx(
          'bg-tertiary-100 rounded-sm',
          'active:bg-tertiary-200',
          'hover:bg-tertiary-300',
        ),
        disabled: clsx(
          'bg-gradient-disabled-100 rounded-sm',
        ),
      },
      size: {
        sm: 'py-2 px-2.5 text-sm',
        md: 'py-3 px-6 text-lg',
        lg: 'py-4 px-6 text-lg',
      },
      fit: {
        true: 'max-w-fit',
        false: 'max-w-full',
      },
      icon: {
        true: 'gap-2',
        false: 'gap-0',
      },
      iconPosition: {
        left: 'flex-row',
        right: 'flex-row-reverse',
      },
      vector: {
        true: 'rounded-md',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fit: false,
    },
  },
);

export type ButtonVariantsProps = VariantProps<typeof buttonVariants>;
