import { cva, VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

export const buttonVariants = cva(
  clsx(
    'flex items-center justify-center shrink-0 transition-all',
    'disabled:pointer-events-none',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ),
  {
    variants: {
      variant: {
        primary: 'bg-primary hover:opacity-50 text-white',
        secondary: 'bg-secondary',
        custom: 'bg-custom',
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
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fit: false,
    },
  },
);

export type ButtonVariantsProps = VariantProps<typeof buttonVariants>;
