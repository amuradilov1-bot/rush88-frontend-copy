import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ComponentProps } from 'react';

export const Close = (props: ComponentProps<typeof DialogPrimitive.Close>) => (
  <DialogPrimitive.Close data-slot="dialog-close" {...props} />
);
