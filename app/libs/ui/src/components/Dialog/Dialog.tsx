'use client';

import { ComponentProps } from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';

import {
  Content,
  Close,
  Footer,
  Header,
  Overlay,
  Portal,
  Title,
  Description,
  Trigger,
} from './components';

const Root = (props: ComponentProps<typeof DialogPrimitive.Root>) => (
  <DialogPrimitive.Root data-slot="dialog" {...props} />
);

export const Dialog = {
  Root,
  Close,
  Content,
  Description,
  Footer,
  Header,
  Overlay,
  Portal,
  Title,
  Trigger,
};
