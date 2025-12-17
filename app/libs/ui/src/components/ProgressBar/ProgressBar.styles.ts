import { cva, VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

export const progressBarContainerVariants = cva(
  clsx('relative w-full overflow-hidden', 'bg-disabled-300', 'rounded-md'),
  {
    variants: {
      size: {
        sm: 'h-5',
        md: 'h-7',
        lg: 'h-9',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const progressBarFillVariants = cva(
  clsx(
    'absolute top-0 left-0 h-full transition-all duration-300 ease-out',
    'rounded-md',
  ),
  {
    variants: {
      variant: {
        primary: '',
        secondary: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

export const progressBarFillStyles = {
  primary: {
    backgroundImage: `repeating-linear-gradient(
      -70deg,
      var(--color-progress-bar-primary-100),
      var(--color-progress-bar-primary-100) 10px,
      var(--color-progress-bar-primary-200) 10px,
      var(--color-progress-bar-primary-200) 20px
    )`,
    backgroundSize: '21px 100%',
    animation: 'progress-bar-stripes 0.6s linear infinite',
  },
  secondary: {
    backgroundImage: `repeating-linear-gradient(
      -70deg,
      var(--color-secondary-100),
      var(--color-secondary-100) 10px,
      var(--color-secondary-300) 10px,
      var(--color-secondary-300) 20px
    )`,
    backgroundSize: '21px 100%',
    animation: 'progress-bar-stripes 0.6s linear infinite',
  },
};

export const progressBarTextVariants = cva(
  clsx(
    'absolute top-0 h-full flex items-center justify-end pr-2',
    'font-bold text-white font-weight-',
    'pointer-events-none',
  ),
  {
    variants: {
      size: {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export type ProgressBarContainerVariantsProps = VariantProps<
  typeof progressBarContainerVariants
>;
export type ProgressBarFillVariantsProps = VariantProps<
  typeof progressBarFillVariants
>;
export type ProgressBarTextVariantsProps = VariantProps<
  typeof progressBarTextVariants
>;
