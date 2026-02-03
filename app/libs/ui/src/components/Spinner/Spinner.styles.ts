import { cva, VariantProps } from 'class-variance-authority';

export const spinnerVariants = cva('animate-spin', {
  variants: {
    size: {
      sm: 'h-4 w-4',
      md: 'h-6 w-6',
      lg: 'h-8 w-8',
      xl: 'h-12 w-12',
    },
    color: {
      primary: '',
      secondary: '',
    },
  },
  defaultVariants: {
    size: 'xl',
    color: 'primary',
  },
});

export const spinnerColorStyles = {
  primary: {
    stroke: 'url(#spinner-gradient-primary)',
  },
  secondary: {
    stroke: 'url(#spinner-gradient-secondary)',
  },
};

export type SpinnerVariantsProps = VariantProps<typeof spinnerVariants>;
