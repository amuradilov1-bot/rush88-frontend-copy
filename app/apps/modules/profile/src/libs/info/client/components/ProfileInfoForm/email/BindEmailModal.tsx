'use client';

import { Form, PostOffice } from '@rush88/ui';
import type { ModalProps } from '@rush88/ui';
import { InfoModal } from '../../InfoModal';
import {
  type CommunicationBindStepType,
  useCommunicationBindFlow,
} from '../hooks/useCommunicationBindFlow';
import { EmailBindForm } from './EmailBindForm';
import { EmailVerificationForm } from './EmailVerificationForm';
import { createEmailBindSchema, type EmailBindSchema } from './bindEmailSchema';
import { useTranslation } from 'react-i18next';

export const BindEmailModal = (props: ModalProps) => {
  const { t } = useTranslation('info');
  const bindSchema = createEmailBindSchema(t);

  const form = Form.useForm<EmailBindSchema>({
    zodSchema: bindSchema,
    shouldUnregister: false,
    defaultValues: { email: '' },
  });

  const { step, handleSubmitDetails, handleSubmitVerification } =
    useCommunicationBindFlow<EmailBindSchema>({
      form,
      codeFieldName: 'emailCode',
      codeRequiredKey: 'verificationCodeRequired',
      t,
      onConfirm: values => {
        /** @TODO Implement backend integration */
        console.log('confirm email binding', values);
      },
    });

  const stepContent: Record<CommunicationBindStepType, React.ReactNode> = {
    enterDetails: <EmailBindForm form={form} onSubmit={handleSubmitDetails} />,
    verification: (
      <EmailVerificationForm form={form} onSubmit={handleSubmitVerification} />
    ),
  };

  return (
    <InfoModal title={t('bindEmailTitle')} icon={<PostOffice />} {...props}>
      {stepContent[step]}
    </InfoModal>
  );
};
