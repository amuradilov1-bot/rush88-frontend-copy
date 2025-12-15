import { cva, VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

export const toggleContainerVariants = cva(
  clsx('flex items-center', 'rounded-md'),
  {
    variants: {
      variant: {
        primary: 'bg-gradient-primary-500',
      },
      size: {
        sm: '',
        md: '',
        lg: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export const toggleItemVariants = cva(
  clsx(
    'relative cursor-pointer transition-all text-white/70',
    'rounded-md text-center font-bold ',
  ),
  {
    variants: {
      variant: {
        primary: '',
        secondary: '',
        tertiary: '',
      },
      size: {
        sm: 'py-1.5 px-4 text-xs',
        md: 'py-3 px-6 text-sm',
        lg: 'py-4 px-8 text-base',
      },
      active: {
        true: 'text-white',
        false: '',
      },
    },
    compoundVariants: [
      {
        variant: 'primary',
        active: true,
        className: 'bg-gradient-primary-100',
      },
      {
        variant: 'secondary',
        active: true,
        className: 'bg-gradient-secondary-100',
      },
      {
        variant: 'tertiary',
        active: true,
        className: 'bg-tertiary-100',
      },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      active: false,
    },
  },
);

export type ToggleContainerVariantsProps = VariantProps<
  typeof toggleContainerVariants
>;
export type ToggleItemVariantsProps = VariantProps<typeof toggleItemVariants>;
