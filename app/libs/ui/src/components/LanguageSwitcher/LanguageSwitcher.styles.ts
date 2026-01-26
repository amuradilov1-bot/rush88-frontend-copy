import { cva, VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

export const languageSwitcherVariants = cva(
  clsx(
    'w-full max-w-sm overflow-hidden',
    'transition-all duration-300 ease-in-out',
  ),
  {
    variants: {
      size: {
        sm: 'text-sm shadow-lg bg-tertiary-400 rounded-lg',
        md: 'text-base shadow-lg bg-tertiary-400 rounded-lg',
        lg: 'text-lg',
      },
      open: {
        true: '',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      open: false,
    },
  },
);

export const dropdownButtonVariants = cva(
  clsx(
    'flex items-center justify-between w-full px-7.5 py-3',
    'bg-transparent text-white border-none',
    'transition-colors duration-200',
  ),
  {
    variants: {
      size: {
        sm: ' text-sm',
        md: ' text-base',
        lg: ' text-lg',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const languageListVariants = cva(
  clsx('overflow-hidden transition-all duration-300 ease-in-out'),
  {
    variants: {
      open: {
        true: 'opacity-100',
        false: 'max-h-0 opacity-0',
      },
    },
    defaultVariants: {
      open: false,
    },
  },
);

export const languageItemVariants = cva(
  clsx(
    'flex items-center px-4 py-3 cursor-pointer text-white',
    'hover:bg-dark-green-300 transition-colors duration-150',
  ),
  {
    variants: {
      selected: {
        true: 'bg-blue-600 hover:bg-blue-500',
        false: 'hover:bg-dark-green-300',
      },
      size: {
        sm: 'px-8 py-2 text-sm hover:bg-bluebarry-300',
        md: 'px-8 py-3 text-base hover:bg-bluebarry-300',
        lg: 'px-8 py-3 text-lg',
      },
    },
    defaultVariants: {
      selected: false,
      size: 'md',
    },
  },
);

export type LanguageSwitcherVariantsProps = VariantProps<
  typeof languageSwitcherVariants
>;
export type DropdownButtonVariantsProps = VariantProps<
  typeof dropdownButtonVariants
>;
export type LanguageListVariantsProps = VariantProps<
  typeof languageListVariants
>;
export type LanguageItemVariantsProps = VariantProps<
  typeof languageItemVariants
>;
