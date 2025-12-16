import { cva, VariantProps } from 'class-variance-authority';

export const textVariants = cva('text-neutral-900', {
  variants: {
    variant: {
      bodyXs: 'text-body-xs',
      bodySm: 'text-body-sm',
      bodyMd: 'text-body-md',
      bodyLg: 'text-body-lg',

      headingXl: 'text-heading-xl',
      heading2xl: 'text-heading-2xl',
      heading3xl: 'text-heading-3xl',
      heading4xl: 'text-heading-4xl',
      heading5xl: 'text-heading-5xl',
      heading6xl: 'text-heading-6xl',
    },
    weight: {
      normal: 'font-normal',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
  },
  defaultVariants: {
    variant: 'bodyMd',
    weight: 'normal',
  },
});

export type TextVariantProps = VariantProps<typeof textVariants>;
