'use client';

import { Form, Text, Button, Input } from '@rush88/ui';
import type { FieldValues, UseFormReturn } from 'react-hook-form';
import { useCommunicationModal } from './CommunicationModalContext';
import { useCountdown } from '@rush88/hooks';
import { useTranslation } from 'react-i18next';
import { appConfig } from '@/appConfig';

type BindVerificationFormProps<T extends FieldValues> = {
  description: React.ReactNode;
  form: UseFormReturn<T>;
  onSubmit: (values: T) => void;
  codeFieldName: 'emailCode' | 'gmailCode' | 'whatsappCode';
  submitLabel?: string;
};

export const BindVerificationForm = <T extends FieldValues>({
  description,
  form,
  onSubmit,
  codeFieldName,
  submitLabel,
}: BindVerificationFormProps<T>) => {
  const { closeModal } = useCommunicationModal();
  const { t } = useTranslation('info');
  const { seconds, isFinished, restart } = useCountdown(
    appConfig.resendLinkCountdownSeconds,
  );

  const handleResendCode = () => {
    restart();
  };

  return (
    <>
      <Text variant="bodySm" className="text-white">
        {description}
      </Text>

      <Form.Provider
        form={form}
        onSubmit={onSubmit}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <Form.Input
            type={Input.Password}
            name={codeFieldName}
            inputProps={{ maxLength: 6 }}
            className="mb-0"
            errorVariant="snackbar"
          />
          {!isFinished && (
            <Text variant="bodySm" className="text-brand-text-100">
              {t('resendCodeCountdown', { seconds })}
            </Text>
          )}

          {isFinished && (
            <Button
              onClick={handleResendCode}
              size="sm"
              type="button"
              variant="transparent"
              className="text-brand-text-100 self-start p-0"
            >
              {t('resendCode')}
            </Button>
          )}
        </div>

        <div className="flex items-center justify-center gap-6">
          <Form.Submit>{submitLabel ?? t('confirm')}</Form.Submit>
          <Button type="button" variant="secondary" onClick={closeModal}>
            {t('cancel')}
          </Button>
        </div>
      </Form.Provider>
    </>
  );
};
