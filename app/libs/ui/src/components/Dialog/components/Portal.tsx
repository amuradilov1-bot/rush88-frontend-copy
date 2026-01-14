import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ComponentProps } from 'react';

export const Portal = (
  props: ComponentProps<typeof DialogPrimitive.Portal>,
) => <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
