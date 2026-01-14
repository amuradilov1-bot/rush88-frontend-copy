import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ComponentProps } from 'react';
import { cn } from '../../../utils';

export const Overlay = ({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay>) => (
  <DialogPrimitive.Overlay
    data-slot="dialog-overlay"
    className={cn(
      'fixed inset-0 z-50',
      'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 ',
      'data-[state=open]:animate-in data-[state=open]:fade-in-0',
      className,
    )}
    {...props}
  />
);
