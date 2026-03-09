'use client';

import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Form, Text, cn } from '@rush88/ui';
import { isValidPhoneNumber, parsePhoneNumber } from '@rush88/utils';
import { getErrorMessage } from '@rush88/error-handling';
import { useCountdown } from '@rush88/hooks';
import { AuthFormTexts, AuthFormTheme } from './types';
import { getVerificationCodeSchema } from '@/libs/auth/shared/schemas';
import { VerificationLayout } from './VerificationLayout';
import { SlideTransition } from '../SlideTransition';

const CODE_LENGTH = 6;

type VerificationCodeScreenProps = {
  contactValue: string;
  onBack: () => void;
  onClose?: () => void;
  onVerify: (code: string) => void | Promise<void>;
  onResend?: () => void | Promise<void>;
  texts: Partial<AuthFormTexts>;
  theme: Partial<AuthFormTheme>;
  title: string;
  loadingContent?: React.ReactNode;
};

export const VerificationCodeScreen = ({
  contactValue,
  onBack,
  onClose,
  onVerify,
  onResend,
  texts,
  theme,
  title,
  loadingContent,
}: VerificationCodeScreenProps) => {
  const { t } = useTranslation(['common']);
  const { seconds, isFinished, restart } = useCountdown(59);

  const form = Form.useForm({
    shouldUnregister: false,
    zodSchema: getVerificationCodeSchema(CODE_LENGTH, {
      required: texts.validationCodeRequired ?? '',
      invalid: texts.validationCodeInvalid ?? '',
    }),
    mode: 'onTouched',
    defaultValues: {
      code: '',
    },
  });

  const authInputCode = form.watch('code');

  const setCodeError = useCallback(
    (error: unknown) => {
      form.setError('code', {
        type: 'manual',
        message: getErrorMessage(error, t),
      });
    },
    [form, t],
  );

  const handleSubmit = useCallback(
    async ({ code }: { code: string }) => {
      try {
        await onVerify(code);
      } catch (error) {
        setCodeError(error);
      }
    },
    [onVerify, setCodeError],
  );

  useEffect(
    function submitAutomaticallyOnCodeCompletion() {
      if (authInputCode?.length === CODE_LENGTH) {
        form.handleSubmit(handleSubmit)();
      }
    },
    [authInputCode, form, handleSubmit],
  );

  const handleResend = async () => {
    restart();
    try {
      await onResend?.();
    } catch (error) {
      setCodeError(error);
    }
  };

  const formatContact = () => {
    if (isValidPhoneNumber(contactValue)) {
      const phoneNumber = parsePhoneNumber(contactValue);
      return phoneNumber?.formatInternational() ?? contactValue;
    }
    return contactValue;
  };

  const resendText = isFinished ? null : texts.resendCountdown?.(seconds);

  const animationViewKey = loadingContent ? 'loading' : 'code-input';

  return (
    <SlideTransition viewKey={animationViewKey}>
      {loadingContent ?? (
        <VerificationLayout
          title={title}
          onBack={onBack}
          onClose={onClose}
          backAriaLabel={texts.backAriaLabel}
          closeAriaLabel={texts.closeButtonAriaLabel}
          theme={theme}
        >
          <Form.Provider form={form} onSubmit={handleSubmit}>
            <div className="flex flex-col items-center gap-3.5 sm:gap-7.5">
              <Text
                variant="bodySm"
                className={cn(theme.verificationInstructionClassName)}
              >
                {texts.verificationInstruction}
              </Text>
              <Text
                variant="bodySm"
                className={cn(theme.verificationContactClassName)}
              >
                {formatContact()}
              </Text>
            </div>

            <div className="my-3.5 flex justify-center sm:my-7.5">
              <Form.AuthCodeInput
                name="code"
                length={CODE_LENGTH}
                data-testid="account-verification-code-input"
              />
            </div>

            <Form.Submit
              variant="primary"
              className={cn(theme.verificationButtonClassName)}
              data-testid="account-verification-submit-button"
            >
              {texts.verifyButton}
            </Form.Submit>

            <div className="flex w-full justify-center">
              {isFinished ? (
                <Button
                  variant="transparent"
                  type="button"
                  onClick={handleResend}
                  className="text-primary-1400 my-auto text-sm underline"
                  data-testid="account-verification-resend-button"
                >
                  {texts.resendLink}
                </Button>
              ) : (
                <span className="text-brand-text-100 my-auto w-full text-center text-sm">
                  {resendText}
                </span>
              )}
            </div>
          </Form.Provider>
        </VerificationLayout>
      )}
    </SlideTransition>
  );
};
