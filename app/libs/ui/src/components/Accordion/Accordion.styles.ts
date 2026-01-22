import { cva } from 'class-variance-authority';

export const accordionItem = cva('border-b', {
  variants: {
    variant: {
      default: '',
      decorated:
        'border-l border-b-0 border-progress-bar-primary-100 rounded-sm px-5 bg-gradient-tertiary-100 text-white',
    },
  },
});

export const accordionTrigger = cva(
  'flex flex-1 items-center justify-between py-4 font-medium transition-all [&[data-state=open]>svg]:rotate-180 py-2.5',
  {
    variants: {
      variant: {
        default: '',
        decorated:
          'text-body-md data-[state=open]:pb-4 [&>svg]:text-tertiary-100',
      },
    },
  },
);

export const accordionContent = cva(
  'overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
  {
    variants: {
      variant: {
        default: '',
        decorated: 'border-t border-primary-1250 pt-3',
      },
    },
  },
);
