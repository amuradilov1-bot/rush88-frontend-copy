import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

export const headerVariants = cva(
  clsx(
    'flex items-center justify-between bg-black text-white',
    'px-2 py-2 sm:px-4 sm:py-4 md:px-6 md:py-3 lg:px-8 lg:py-6',
  ),
);

export const leftSectionVariants = cva(
  'flex items-center gap-2 sm:gap-2 md:gap-4 lg:gap-6',
);

export const rightSectionVariants = cva(
  'flex items-center gap-2 sm:gap-2 md:gap-4 lg:gap-6',
);

export const logoContainerVariants = cva(
  'flex items-center [&>img]:h-6 [&>img]:w-auto sm:[&>img]:h-8 md:[&>img]:h-10',
);

export const headerStyles = headerVariants();
export const leftSectionStyles = leftSectionVariants();
export const rightSectionStyles = rightSectionVariants();
export const logoContainerStyles = logoContainerVariants();
