import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export const accordionMenuBgVariants = cva('absolute z-1 ', {
  variants: {
    variant: {
      lg: 'top-0 left-0 right-0 bottom-0',
      md: 'top-1 left-2 right-2 bottom-0 h-10 max-w-40',
      sm: 'top-0 left-0 right-0 bottom-0 hidden',
    },
    collapsed: {
      true: 'hidden',
      false: 'block',
    },
  },
  defaultVariants: {
    collapsed: false,
  },
});

export const submenuChevronVariants = cva('transition-transform duration-200', {
  variants: {
    variant: {
      lg: '',
      md: '',
      sm: 'hidden justify-center',
    },
    isOpen: {
      true: 'rotate-180',
      false: '',
    },
  },
  defaultVariants: {
    isOpen: false,
  },
});

export const menuItemVariantsWraper = cva('w-full overflow-hidden', {
  variants: {
    collapsed: {
      true: 'bg-tertiary-400 rounded-lg',
      false: '',
    },
    open: {
      true: 'bg-tertiary-400 rounded-lg',
      false: '',
    },
  },
  compoundVariants: [
    { collapsed: true, open: true, className: 'bg-transparent rounded-none' },
  ],
  defaultVariants: {
    collapsed: false,
    open: false,
  },
});

export const menuItemVariants = cva(
  clsx(
    'flex justify-between items-center gap-3 cursor-pointer transition-all duration-200 relative w-full rounded-lg',
  ),
  {
    variants: {
      variant: {
        lg: 'px-5 h-10',
        md: 'px-4 h-11',
        sm: 'px-3 h-10 justify-center hover:bg-primary-650 rounded-none',
      },
      collapsed: {
        true: 'justify-center px-2',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'lg',
      collapsed: false,
    },
  },
);

export const iconVariants = cva('flex-shrink-0 transition-colors', {
  variants: {
    variant: {
      lg: 'w-5 h-5',
      md: 'w-5 h-5',
      sm: 'w-4.5 h-4.5',
    },
    isActive: {
      true: 'text-yellow-400',
      false: 'text-white/70 group-hover:text-white',
    },
  },
  defaultVariants: {
    variant: 'lg',
    isActive: false,
  },
});

export const submenuTextVariants = cva('flex-1 font-bold', {
  variants: {
    variant: {
      lg: 'flex-1 font-bold',
      md: 'flex-1 font-bold',
      sm: 'hidden',
    },
  },
});

export const labelVariants = cva('font-medium transition-colors', {
  variants: {
    variant: {
      lg: 'text-sm',
      md: 'text-sm',
      sm: 'text-xs hidden',
    },
    isActive: {
      true: 'text-white',
      false: 'text-siderbar-yellow group-hover:text-white',
    },
    collapsed: {
      true: 'hidden',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'lg',
    isActive: false,
    collapsed: false,
  },
});

export const chevronVariants = cva(
  'flex-shrink-0 w-4 h-4 transition-all duration-200 z-10',
  {
    variants: {
      variant: {
        lg: 'w-4 h-4',
        md: 'w-4 h-4',
        sm: 'hidden justify-center',
      },
      isActive: {
        true: 'text-white',
        false: 'text-white group-hover:text-white',
      },
      isOpen: {
        true: 'rotate-180',
        false: '',
      },
    },
    defaultVariants: {
      isActive: false,
      isOpen: false,
    },
  },
);

export const submenuVariants = cva(
  'relative space-y-1 overflow-hidden transition-all duration-200',
  {
    variants: {
      variant: {
        lg: '',
        md: '',
        sm: '',
      },
      isOpen: {
        true: 'max-h-400 opacity-100 pb-2',
        false: 'max-h-0 opacity-0',
      },
    },
    defaultVariants: {
      isOpen: false,
    },
  },
);

export const tooltipVariants = cva(
  'absolute left-full px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50',
);

export const submenuItemVariants = cva(
  clsx(
    'flex items-center cursor-pointer text-white transition-all duration-200',
    'hover:bg-primary-650 w-full',
  ),
  {
    variants: {
      variant: {
        lg: 'h-10 text-sm gap-3',
        md: 'h-9.5 text-sm gap-2',
        sm: 'h-9 text-xs justify-center',
      },
      isActive: {
        true: 'bg-primary-650 text-white',
        false: 'text-white/70 hover:text-white',
      },
      collapsed: {
        true: 'justify-center items-center px-2 py-3',
        false: '',
      },
    },
    compoundVariants: [
      { collapsed: false, variant: 'lg', className: 'px-5' },
      { collapsed: false, variant: 'md', className: 'px-4' },
      { collapsed: false, variant: 'sm', className: 'px-3' },
    ],
    defaultVariants: {
      variant: 'lg',
      isActive: false,
      collapsed: false,
    },
  },
);

export const submenuIconVariants = cva('flex-shrink-0', {
  variants: {
    variant: {
      lg: 'w-5 h-5',
      md: 'w-5 h-5',
      sm: 'w-4.5 h-4.5',
    },
    isActive: {
      true: 'text-white',
      false: 'text-white/50',
    },
  },
  defaultVariants: {
    variant: 'lg',
    isActive: false,
  },
});

export const nestedSubmenuVariants = cva(
  'overflow-hidden transition-all duration-200',
  {
    variants: {
      isOpen: {
        true: 'max-h-96 opacity-100',
        false: 'max-h-0 opacity-0',
      },
    },
    defaultVariants: {
      isOpen: false,
    },
  },
);
