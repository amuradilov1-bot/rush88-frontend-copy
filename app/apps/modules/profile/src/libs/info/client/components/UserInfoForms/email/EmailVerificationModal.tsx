'use client';

import type { ModalProps } from '@casino/ui';
import { useTranslation } from 'react-i18next';
import { Phone } from '@casino/ui';

import { createEmailVerificationSchema } from './emailSchema';
import { VerificationCodeModal } from '../VerificationCodeModal';

type EmailVerificationModalProps = ModalProps;

export const EmailVerificationModal = (props: EmailVerificationModalProps) => {
  const { t } = useTranslation('info');

  const schema = createEmailVerificationSchema(t);

  return (
    <VerificationCodeModal
      title={t('emailVerificationTitle')}
      icon={<Phone />}
      description={t('emailCodeDescription')}
      zodSchema={schema}
      countdownText={seconds => t('resendCodeCountdown', { seconds })}
      resendLabel={t('resendCode')}
      confirmLabel={t('confirm')}
      cancelLabel={t('cancel')}
      onConfirm={values => {
        console.log('verify email code', values);
      }}
      {...props}
    />
  );
};
