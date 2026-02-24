'use client';

import { Button, cn } from '@rush88/ui';
import type { ButtonProps } from '@rush88/ui';

type CommunicationButtonProps = ButtonProps & { isConnected?: boolean };

export const CommunicationButton = ({
  className,
  children,
  isConnected = false,
  ...props
}: CommunicationButtonProps) => (
  <Button
    type="button"
    icon
    variant="transparent"
    className={cn(
      'text-brand-text-100 size-11 p-0',
      className,
      !isConnected && 'bg-[rgb(50,62,102)]',
      isConnected && 'bg-gradient-primary-110 text-white',
    )}
    disabled={isConnected}
    {...props}
  >
    {children}
  </Button>
);
