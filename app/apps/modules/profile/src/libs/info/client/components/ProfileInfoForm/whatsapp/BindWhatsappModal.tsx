'use client';

import { Form, WhatsApp } from '@rush88/ui';
import type { ModalProps } from '@rush88/ui';
import { BindModal } from '../BindModal';
import {
  type CommunicationBindStepType,
  useCommunicationBindFlow,
} from '../hooks/useCommunicationBindFlow';
import { WhatsappBindForm } from './WhatsappBindForm';
import { WhatsappVerificationForm } from './WhatsappVerificationForm';
import {
  createWhatsappBindSchema,
  type WhatsappBindSchema,
} from './bindWhatsappSchema';
import { useTranslation } from 'react-i18next';

export const BindWhatsappModal = (props: ModalProps) => {
  const { t } = useTranslation('info');
  const bindSchema = createWhatsappBindSchema(t);

  const form = Form.useForm<WhatsappBindSchema>({
    zodSchema: bindSchema,
    shouldUnregister: false,
    defaultValues: {
      whatsappNumber: '',
      whatsappCountryCode: '',
    },
  });

  const { step, handleSubmitDetails, handleSubmitVerification } =
    useCommunicationBindFlow<WhatsappBindSchema>({
      form,
      codeFieldName: 'whatsappCode',
      codeRequiredKey: 'whatsappCodeRequired',
      t,
      onConfirm: values => {
        /** @TODO Implement backend integration */
        console.log('open whatsapp', values);
      },
    });

  const stepContent: Record<CommunicationBindStepType, React.ReactNode> = {
    enterDetails: (
      <WhatsappBindForm form={form} onSubmit={handleSubmitDetails} />
    ),
    verification: (
      <WhatsappVerificationForm
        form={form}
        onSubmit={handleSubmitVerification}
      />
    ),
  };

  return (
    <BindModal title={t('bindWhatsappTitle')} icon={<WhatsApp />} {...props}>
      {stepContent[step]}
    </BindModal>
  );
};
