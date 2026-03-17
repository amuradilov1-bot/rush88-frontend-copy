'use client';

import { ReactNode } from 'react';
import { Button, Close, ChevronLeft, Text, cn } from '@casino/ui';

import { AuthFormTheme } from './types';

type VerificationLayoutProps = {
  children: ReactNode;
  title: string;
  onBack?: () => void;
  onClose?: () => void;
  backAriaLabel?: string;
  closeAriaLabel?: string;
  theme: Pick<
    Partial<AuthFormTheme>,
    | 'verificationContainerClassName'
    | 'verificationHeaderClassName'
    | 'verificationBackButtonClassName'
    | 'verificationTitleClassName'
    | 'closeButtonClassName'
  >;
};

export const VerificationLayout = ({
  children,
  title,
  onBack,
  onClose,
  backAriaLabel,
  closeAriaLabel,
  theme,
}: VerificationLayoutProps) => {
  return (
    <section className={cn(theme.verificationContainerClassName)}>
      <header className={cn(theme.verificationHeaderClassName)}>
        {onBack && (
          <Button
            type="button"
            variant="transparent"
            fit
            icon
            aria-label={backAriaLabel}
            onClick={onBack}
            className={cn(theme.verificationBackButtonClassName)}
            data-testid="account-verification-back-button"
          >
            <ChevronLeft className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </Button>
        )}

        <Text variant="bodyLg" className={cn(theme.verificationTitleClassName)}>
          {title}
        </Text>

        {onClose && (
          <Button
            type="button"
            variant="tertiary"
            fit
            icon
            aria-label={closeAriaLabel}
            onClick={onClose}
            className={cn(theme.closeButtonClassName)}
            data-testid="account-verification-close-button"
          >
            <Close className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Button>
        )}
      </header>

      {children}
    </section>
  );
};
