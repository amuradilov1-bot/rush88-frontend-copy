'use client';

import { Command as CommandPrimitive } from 'cmdk';
import { ComponentProps } from 'react';
import { cn } from '../../utils';
import { Dialog } from '../Dialog';

import {
  Input,
  Empty,
  Item,
  List,
  Group,
  Separator,
  Shortcut,
} from './components';

const Root = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive>) => (
  <CommandPrimitive
    data-slot="command"
    className={cn(
      'flex h-full w-full flex-col overflow-hidden rounded-md',
      className,
    )}
    {...props}
  />
);

const InternalDialog = ({
  title,
  description,
  children,
  className,
  showCloseButton,
  ...props
}: ComponentProps<typeof Dialog.Root> & {
  title?: string;
  description?: string;
  showCloseButton?: boolean;
  className?: string;
}) => {
  return (
    <Dialog.Root {...props}>
      <Dialog.Header className="sr-only">
        <Dialog.Title>{title}</Dialog.Title>
        <Dialog.Description>{description}</Dialog.Description>
      </Dialog.Header>

      <Dialog.Content
        className={cn('overflow-hidden p-0', className)}
        showCloseButton={showCloseButton}
      >
        <Root
          className={cn(
            '[&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0',
            '[&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12',
            '[&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5',
            '[&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium',
            '**:data-[slot=command-input-wrapper]:h-12',
          )}
        >
          {children}
        </Root>
      </Dialog.Content>
    </Dialog.Root>
  );
};

export const Command = {
  Root,
  Dialog: InternalDialog,
  Input,
  List,
  Empty,
  Group,
  Item,
  Shortcut,
  Separator,
};
