'use client';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    theme="dark"
    position="top-right"
    closeButton
    className="toaster group"
    toastOptions={{
      classNames: {
        /**
         * we used tailwind's arbitrary values because taiwlinds' scanner
         * has problems with handling "/" and "!" in the same class
         *
         * we are using important utilities to make sure that these styles are applied
         * in Sonner because Sonner applies its own styles that might override ours
         */
        closeButton:
          'absolute! top-[50%]! left-auto! right-4! [transform:translateY(-50%)]! w-6! h-6! rounded! bg-[var(--color-black-700)]!',
        content: 'pr-10!',
      },
    }}
    style={
      {
        '--normal-bg': 'var(--color-tertiary-390)',
        '--normal-text': 'var(--color-white)',
        '--normal-border': 'var(--color-disabled-150)',
        '--border-radius': 'var(--radius-lg)',
      } as React.CSSProperties
    }
    {...props}
  />
);

export { Toaster };
