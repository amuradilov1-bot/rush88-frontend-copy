'use client';

import { Form } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import type { EmailBindSchema } from './bindEmailSchema';
import { BindVerificationForm } from '../BindVerificationForm';

type EmailVerificationFormProps = {
  form: ReturnType<typeof Form.useForm<EmailBindSchema>>;
  onSubmit: (values: EmailBindSchema) => void;
};

export const EmailVerificationForm = ({
  form,
  onSubmit,
}: EmailVerificationFormProps) => {
  const { t } = useTranslation('info');

  return (
    <BindVerificationForm<EmailBindSchema>
      description={t('emailCodeDescription')}
      form={form}
      onSubmit={onSubmit}
      codeFieldName="emailCode"
    />
  );
};
