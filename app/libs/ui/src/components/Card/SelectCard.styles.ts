import { cva, VariantProps } from 'class-variance-authority';

export const selectCardVariants = cva(
  'relative flex items-start justify-between rounded-lg px-4 py-2 text-left w-full border bg-tertiary-390 text-white cursor-pointer',
  {
    variants: {
      variant: {
        default: 'hover:bg-tertiary-460',
      },
      active: {
        true: [
          // Makes the border color transparent so the gradient background
          // (border-box layer defined in theme.css app/libs/ui/src/styles/theme.css) shows through the border area
          'border-transparent',
          // Applied via CSS var because Tailwind can't express dual-layer
          // background shorthand (padding-box + border-box) in a single utility
          '[background:var(--background-select-card-active)]',
          'hover:[background:var(--background-select-card-active-hover)]',
        ],
        false: 'border-disabled-150',
      },
    },
    defaultVariants: {
      variant: 'default',
      active: false,
    },
  },
);

export type SelectCardVariantsProps = VariantProps<typeof selectCardVariants>;
