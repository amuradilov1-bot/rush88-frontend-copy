import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';

const alignmentStyles = clsx(
  'has-[>[data-align=inline-start]]:[&_[data-slot=input-group-control]]:pl-2 ',
  'has-[>[data-align=inline-end]]:[&_[data-slot=input-group-control]]:pr-2 ',
  'has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&_[data-slot=input-group-control]]:pb-3 ',
  'has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&_[data-slot=input-group-control]]:pt-3',
  'border-tertiary-700 bg-black-700 hover:border-tertiary-300 focus-within:transparent focus-within:hover:transparent focus-within:shadow-input-focus flex-nowrap items-stretch rounded-sm border-1 font-medium text-white',
);

export const inputGroupVariants = cva(
  clsx(
    'group/input-group relative flex w-full min-w-0 items-center transition-[color,box-shadow] outline-none ',
    'has-[>textarea]:h-auto ',
    'has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot=input-group-control]:focus-visible]:ring-none ',
    'has-[[data-slot][aria-invalid=true]]:border-danger-500 has-[[data-slot][aria-invalid=true]]:hover:border-danger-500 has-[[data-slot][aria-invalid=true]]:rounded-b-none',
    'has-[[data-slot][aria-invalid=true]]:[&>*>*]:border-transparent has-[[data-slot][aria-invalid=true]]:[&>*>*]:hover:border-transparent',
    'outline-none',
  ),
  {
    variants: {
      variant: {
        default: `${alignmentStyles}`,
        auth: `${alignmentStyles}`,
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);
