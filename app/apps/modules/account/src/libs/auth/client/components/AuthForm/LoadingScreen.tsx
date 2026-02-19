'use client';

import { Spinner, Text, cn } from '@rush88/ui';

import { AuthFormTexts, AuthFormTheme } from './types';
import { VerificationLayout } from './VerificationLayout';

type LoadingScreenProps = {
  subtitle?: string;
  onBack?: () => void;
  onClose?: () => void;
  texts?: Pick<
    Partial<AuthFormTexts>,
    'backAriaLabel' | 'closeButtonAriaLabel'
  >;
  theme: Partial<AuthFormTheme>;
  title: string;
};

export const LoadingScreen = ({
  subtitle,
  onBack,
  onClose,
  texts,
  theme,
  title,
}: LoadingScreenProps) => {
  return (
    <VerificationLayout
      title={title}
      onBack={onBack}
      onClose={onClose}
      backAriaLabel={texts?.backAriaLabel}
      closeAriaLabel={texts?.closeButtonAriaLabel}
      theme={theme}
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-7.5 py-2.5 pb-25 sm:pb-15">
        {subtitle && (
          <Text
            variant="bodySm"
            className={cn(theme.verificationInstructionClassName)}
          >
            {subtitle}
          </Text>
        )}

        <Spinner ariaLabel="Loading" />
      </div>
    </VerificationLayout>
  );
};
