'use client';

import { Form, Google } from '@rush88/ui';
import type { ModalProps } from '@rush88/ui';
import { InfoModal } from '../../InfoModal';
import {
  type CommunicationBindStepType,
  useCommunicationBindFlow,
} from '../hooks/useCommunicationBindFlow';
import { GmailBindForm } from './GmailBindForm';
import { GmailVerificationForm } from './GmailVerificationForm';
import { createGmailBindSchema, type GmailBindSchema } from './bindGmailSchema';
import { useTranslation } from 'react-i18next';

export const BindGmailModal = (props: ModalProps) => {
  const { t } = useTranslation('info');
  const bindSchema = createGmailBindSchema(t);

  const form = Form.useForm<GmailBindSchema>({
    zodSchema: bindSchema,
    shouldUnregister: false,
    defaultValues: { gmail: '' },
  });

  const { step, handleSubmitDetails, handleSubmitVerification } =
    useCommunicationBindFlow<GmailBindSchema>({
      form,
      codeFieldName: 'gmailCode',
      codeRequiredKey: 'verificationCodeRequired',
      t,
      onConfirm: values => {
        /** @TODO Implement backend integration */
        console.log('confirm gmail binding', values);
      },
    });

  const stepContent: Record<CommunicationBindStepType, React.ReactNode> = {
    enterDetails: <GmailBindForm form={form} onSubmit={handleSubmitDetails} />,
    verification: (
      <GmailVerificationForm form={form} onSubmit={handleSubmitVerification} />
    ),
  };

  return (
    <InfoModal title={t('bindGmailTitle')} icon={<Google />} {...props}>
      {stepContent[step]}
    </InfoModal>
  );
};
