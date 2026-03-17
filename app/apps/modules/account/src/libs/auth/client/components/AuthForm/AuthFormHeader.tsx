import { Button, Close, Text, cn } from '@casino/ui';
import type { ReactNode } from 'react';

type AuthFormHeaderProps = {
  onClose?: () => void;
  title: string;
  brandLogo?: ReactNode;
  titleClassName?: string;
  closeButtonClassName?: string;
  closeAriaLabel: string;
};

export const AuthFormHeader = ({
  onClose,
  title,
  brandLogo,
  titleClassName,
  closeButtonClassName,
  closeAriaLabel,
}: AuthFormHeaderProps) => {
  return (
    <header className="flex items-center justify-between gap-1">
      <Text variant="bodyLg" className={cn(titleClassName)}>
        {title}
      </Text>
      {brandLogo}

      <Button
        type="button"
        variant="tertiary"
        fit
        icon
        aria-label={closeAriaLabel}
        onClick={onClose}
        className={cn(closeButtonClassName)}
        data-testid="account-auth-close-button"
      >
        <Close className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
    </header>
  );
};
