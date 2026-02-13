import { cva } from 'class-variance-authority';

export const footerVariants = cva('w-full text-white', {
  variants: {
    variant: {
      default: '',
    },
    size: {
      lg: 'py-6',
      md: 'py-6',
      sm: 'py-2',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

export const footerContainer = cva('mx-auto w-full px-4', {
  variants: {
    size: {
      lg: 'max-w-[1280px]',
      md: 'max-w-[868px]',
      sm: 'max-w-[328px]',
    },
  },
  defaultVariants: {
    size: 'lg',
  },
});

export const footerLogoWrap = cva('flex justify-start', {
  variants: {
    size: {
      lg: 'mb-8',
      md: 'mb-8',
      sm: 'mb-3 justify-center',
    },
  },
  defaultVariants: {
    size: 'lg',
  },
});

export const footerNavWrap = cva('col-span-4', {
  variants: {
    size: {
      lg: 'order-1',
      md: 'order-1',
      sm: 'order-1',
    },
  },
  defaultVariants: {
    size: 'lg',
  },
});

export const footerMiddleContacts = cva('col-span-5', {
  variants: {
    size: {
      lg: 'order-2',
      md: 'order-2',
      sm: 'order-3',
    },
  },
  defaultVariants: {
    size: 'lg',
  },
});

export const footerButtonWrap = cva('col-span-3 md:flex md:justify-center', {
  variants: {
    size: {
      lg: 'order-3',
      md: 'order-3',
      sm: 'order-2',
    },
  },
  defaultVariants: {
    size: 'lg',
  },
});

export const footerNav = cva('flex flex-col gap-4', {
  variants: {
    size: {
      lg: 'gap-4',
      md: 'gap-4',
      sm: 'gap-3',
    },
  },
  defaultVariants: {
    size: 'lg',
  },
});

export const footerLogo = cva('flex justify-center', {
  variants: {
    size: {
      lg: 'mb-8',
      md: 'mb-8',
      sm: 'mb-3',
    },
  },
  defaultVariants: {
    size: 'lg',
  },
});

export const footerTopGrid = cva('flex', {
  variants: {
    size: {
      lg: 'justify-between',
      md: 'justify-between',
      sm: 'flex-col justify-center align-center text-center gap-5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const footerLink = cva(
  'text-white hover:text-primary-300 transition-colors',
  {
    variants: {
      size: {
        lg: 'text-sm font-bold leading-5',
        md: 'text-sm font-bold leading-5',
        sm: 'text-xs font-bold leading-4',
      },
    },
    defaultVariants: { size: 'lg' },
  },
);

export const footerContactLabel = cva(
  'font-semibold text-primary-300 leading-5',
  {
    variants: {
      size: {
        lg: 'text-sm',
        md: 'text-sm',
        sm: 'text-sm',
      },
    },
    defaultVariants: { size: 'lg' },
  },
);

export const footerContactValue = cva(
  'text-white hover:text-primary-300 transition-colors',
  {
    variants: {
      size: {
        lg: 'text-sm',
        md: 'text-sm',
        sm: 'text-sm uppercase',
      },
    },
    defaultVariants: { size: 'lg' },
  },
);

export const footerSupportButton = cva(
  'rounded-md font-semibold text-white shadow-[0_2px_0_rgba(0,0,0,0.35)] bg-gradient-primary-100 hover:opacity-90',
  {
    variants: {
      size: {
        lg: 'h-11 px-5 text-[13px] w-full md:w-[210px]',
        md: 'h-10 px-4 text-[12px] w-full md:w-[190px]',
        sm: 'h-10 px-4 text-[12px] w-full md:w-[170px]',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

export const footerBadgesWrap = cva(
  'mt-8 flex flex-wrap items-center justify-center gap-8 md:justify-between',
  {
    variants: {
      size: {
        lg: 'gap-10',
        md: 'gap-8',
        sm: 'gap-6 mt-3 hidden',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

export const footerBadgesWrapMobile = cva(
  'flex flex-col items-center justify-center gap-3',
  {
    variants: {
      size: {
        lg: 'hidden',
        md: 'hidden',
        sm: 'mt-3',
      },
    },
    defaultVariants: { size: 'md' },
  },
);
