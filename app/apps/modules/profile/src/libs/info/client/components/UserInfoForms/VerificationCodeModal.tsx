'use client';

import { Form, Text, Button, Input } from '@rush88/ui';
import type { ModalProps } from '@rush88/ui';
import { useCountdown } from '@rush88/hooks';
import type { z } from 'zod';

import { InfoModal } from '../InfoModal';

type VerificationCodeModalProps = Omit<ModalProps, 'title'> & {
  title: React.ReactNode;
  icon: React.ReactNode;
  description: React.ReactNode;
  zodSchema: z.ZodTypeAny;
  onConfirm: (values: unknown) => void;
  countdownText?: (secondsLeft: number) => React.ReactNode;
  resendLabel?: React.ReactNode;
  confirmLabel?: React.ReactNode;
  cancelLabel?: React.ReactNode;
};

export const VerificationCodeModal = ({
  title,
  icon,
  description,
  zodSchema,
  onConfirm,
  countdownText,
  resendLabel,
  confirmLabel,
  cancelLabel,
  ...modalProps
}: VerificationCodeModalProps) => {
  const form = Form.useForm({
    zodSchema,
  });

  const { seconds: secondsLeft, isFinished, restart } = useCountdown(90);

  const handleResendCode = () => {
    restart();
  };

  const handleSubmit = (values: unknown) => {
    onConfirm(values);
  };

  return (
    <InfoModal title={title} icon={icon} {...modalProps}>
      <Text variant="bodySm" className="text-white">
        {description}
      </Text>

      <Form.Provider
        form={form}
        onSubmit={handleSubmit}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <Form.Input
            type={Input.Password}
            name="verificationCode"
            inputProps={{ maxLength: 6 }}
            className="mb-0"
            errorVariant="snackbar"
          />
          {!isFinished && countdownText && (
            <Text variant="bodySm" className="text-brand-text-100">
              {countdownText(secondsLeft)}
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
              {resendLabel ?? 'Resend code'}
            </Button>
          )}
        </div>

        <div className="flex items-center justify-center gap-6">
          <Form.Submit>{confirmLabel ?? 'Confirm'}</Form.Submit>
          <Button
            type="button"
            variant="secondary"
            onClick={() => modalProps.onClose(false)}
          >
            {cancelLabel ?? 'Cancel'}
          </Button>
        </div>
      </Form.Provider>
    </InfoModal>
  );
};
