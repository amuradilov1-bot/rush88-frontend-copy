'use client';

import { Form } from '@casino/ui';
import { useTranslation } from 'react-i18next';
import type { GmailBindSchema } from './bindGmailSchema';
import { BindVerificationForm } from '../BindVerificationForm';

type GmailVerificationFormProps = {
  form: ReturnType<typeof Form.useForm<GmailBindSchema>>;
  onSubmit: (values: GmailBindSchema) => void;
};

export const GmailVerificationForm = ({
  form,
  onSubmit,
}: GmailVerificationFormProps) => {
  const { t } = useTranslation('info');

  return (
    <BindVerificationForm<GmailBindSchema>
      description={t('gmailCodeDescription')}
      form={form}
      onSubmit={onSubmit}
      codeFieldName="gmailCode"
    />
  );
};
