import { cva } from 'class-variance-authority';

export const accordionMenuBgVariants = cva(
  'absolute z-1 hidden md:block md:top-1 md:left-2 md:right-2 md:bottom-0 md:h-10 md:max-w-40 lg:top-0 lg:left-0 lg:right-0 lg:bottom-0 lg:h-auto lg:max-w-none',
  {
    variants: {
      collapsed: {
        true: 'hidden',
        false: '',
      },
    },
    defaultVariants: {
      collapsed: false,
    },
  },
);

export const submenuChevronVariants = cva(
  'transition-transform duration-200 hidden md:inline-flex',
  {
    variants: {
      isOpen: {
        true: 'rotate-180',
        false: '',
      },
    },
    defaultVariants: {
      isOpen: false,
    },
  },
);

export const menuItemVariants = cva(
  'flex justify-between items-center gap-3 cursor-pointer transition-all duration-200 relative w-full lg:h-11 md:h-11 h-9 px-5',
  {
    variants: {
      collapsed: {
        true: 'justify-center',
        false: '',
      },
    },
    defaultVariants: {
      collapsed: false,
    },
  },
);

export const menuItemResponsive =
  'rounded-none hover:bg-primary-650 px-3 h-10 justify-center ' +
  'md:rounded-lg md:px-4 md:h-11 md:justify-between md:hover:bg-transparent ' +
  'lg:px-5 lg:h-12';

export const iconVariants = cva(
  'flex-shrink-0 transition-colors w-4.5 h-4.5 md:w-5 md:h-5',
  {
    variants: {
      isActive: {
        true: 'text-yellow-400',
        false: 'text-white/70 group-hover:text-white',
      },
    },
    defaultVariants: {
      isActive: false,
    },
  },
);

export const submenuTextVariants = cva(
  'flex-1 font-bold hidden md:block lg:text-sm md:text-sm',
);

export const labelVariants = cva(
  'font-medium transition-colors hidden md:inline text-sm',
  {
    variants: {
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
      isActive: false,
      collapsed: false,
    },
  },
);

export const chevronVariants = cva(
  'flex-shrink-0 w-4 h-4 transition-all duration-200 z-10 hidden md:inline-flex',
  {
    variants: {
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
  "relative space-y-1 overflow-hidden pb-2 transition-all duration-200 after:content-[''] after:absolute after:left-0 after:bottom-1 md:after:bottom-0 after:w-full after:h-[2px] after:bg-[#253E5A] after:rounded",
  {
    variants: {
      isOpen: {
        true: 'max-h-400 opacity-100',
        false: 'max-h-0 opacity-0',
      },
    },
    defaultVariants: {
      isOpen: false,
    },
  },
);

export const tooltipVariants =
  'absolute left-full px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50';

export const submenuItemVariants = cva(
  'flex items-center cursor-pointer text-white text-left transition-all duration-200 hover:bg-primary-650 w-full lg:h-10 md:h-10 h-9 px-5 lg:px-5 md:px-5 lg:gap-2 md:gap-2',
  {
    variants: {
      isActive: {
        true: 'bg-primary-650 text-white',
        false: 'text-white/70 hover:text-white',
      },
      collapsed: {
        true: 'justify-center items-center px-2 py-3',
        false: '',
      },
    },
    defaultVariants: {
      isActive: false,
      collapsed: false,
    },
  },
);

export const submenuItemResponsive =
  'h-9 text-xs justify-center px-3 ' +
  'md:h-9.5 md:text-sm md:gap-2 md:justify-start md:px-4 ' +
  'lg:h-10 lg:gap-3 lg:px-5';

export const submenuIconVariants = cva(
  'flex-shrink-0 w-4.5 h-4.5 md:w-5 md:h-5',
  {
    variants: {
      isActive: {
        true: 'text-white',
        false: 'text-white/50',
      },
    },
    defaultVariants: {
      isActive: false,
    },
  },
);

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
