import { cva, VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

export const buttonVariants = cva(
  clsx(
    'flex items-center justify-center shrink-0 transition-all text-white rounded-sm',
    'disabled:pointer-events-none',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ),
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-primary-100 active:bg-gradient-primary-200 hover:bg-gradient-primary-300',
        secondary:
          'bg-gradient-secondary-100 active:bg-gradient-secondary-200 hover:bg-gradient-secondary-300',
        tertiary:
          'bg-tertiary-100 active:bg-tertiary-200 hover:bg-tertiary-300',
        disabled: 'bg-gradient-disabled-100',
        ghost:
          'bg-transparent border-1 border-tertiary-100 [&_svg]:text-tertiary-100 text-white',
        transparent: 'bg-transparent border-none',
        soft: 'bg-primary-1250 hover:bg-primary-1270 active:bg-primary-1300',
      },
      size: {
        sm: 'py-2 px-2.5 text-sm',
        md: 'py-3 px-6 text-md',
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
