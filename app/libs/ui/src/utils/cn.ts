import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'heading-6xl',
        'heading-5xl',
        'heading-4xl',
        'heading-3xl',
        'heading-2xl',
        'heading-xl',
        'body-xs',
        'body-sm',
        'body-md',
        'body-lg',
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
