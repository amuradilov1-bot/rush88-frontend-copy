import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ComponentProps } from 'react';

export const Trigger = (
  props: ComponentProps<typeof DialogPrimitive.Trigger>,
) => <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
