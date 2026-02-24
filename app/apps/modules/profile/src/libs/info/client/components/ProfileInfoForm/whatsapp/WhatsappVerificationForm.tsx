'use client';

import { Form } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import type { WhatsappBindSchema } from './bindWhatsappSchema';
import { BindVerificationForm } from '../BindVerificationForm';

type WhatsappVerificationFormProps = {
  form: ReturnType<typeof Form.useForm<WhatsappBindSchema>>;
  onSubmit: (values: WhatsappBindSchema) => void;
};

export const WhatsappVerificationForm = ({
  form,
  onSubmit,
}: WhatsappVerificationFormProps) => {
  const { t } = useTranslation('info');

  return (
    <BindVerificationForm<WhatsappBindSchema>
      description={t('whatsappCodeDescription')}
      form={form}
      onSubmit={onSubmit}
      codeFieldName="whatsappCode"
    />
  );
};
