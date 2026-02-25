'use client';

import type { ModalProps } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import { Phone } from '@rush88/ui';

import { createPhoneVerificationSchema } from './phoneSchema';
import { VerificationCodeModal } from '../VerificationCodeModal';

type PhoneVerificationModalProps = ModalProps;

export const PhoneVerificationModal = (props: PhoneVerificationModalProps) => {
  const { t } = useTranslation('info');

  const schema = createPhoneVerificationSchema(t);

  return (
    <VerificationCodeModal
      title={t('phoneVerificationTitle')}
      icon={<Phone />}
      description={t('phoneCodeDescription')}
      zodSchema={schema}
      countdownText={seconds => t('resendCodeCountdown', { seconds })}
      resendLabel={t('resendCode')}
      confirmLabel={t('confirm')}
      cancelLabel={t('cancel')}
      onConfirm={values => {
        console.log('verify phone code', values);
      }}
      {...props}
    />
  );
};
