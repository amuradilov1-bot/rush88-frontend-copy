import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ComponentProps } from 'react';

import { Portal } from './Portal';
import { Overlay } from './Overlay';
import { Close } from './Close';

import { cn } from '../../../utils';

type ContentProps = ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean;
  closeButtonAriaLabel?: string;
};

export const Content = ({
  className,
  children,
  showCloseButton = true,
  closeButtonAriaLabel = 'Close dialog',
  ...props
}: ContentProps) => {
  return (
    <Portal data-slot="dialog-portal">
      <Overlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          'z-50 grid w-full gap-4 rounded-lg border p-6 duration-200 outline-none',
          'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
          'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          'fixed top-[50%] left-[50%] max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%]',
          'focus:ring-ring',
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <Close>
            <span className="sr-only">{closeButtonAriaLabel}</span>
          </Close>
        )}
      </DialogPrimitive.Content>
    </Portal>
  );
};
