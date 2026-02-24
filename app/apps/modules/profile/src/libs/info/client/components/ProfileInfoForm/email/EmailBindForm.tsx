'use client';

import { Form } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import type { EmailBindSchema } from './bindEmailSchema';
import { BindDetailsForm } from '../BindDetailsForm';

type EmailBindFormProps = {
  form: ReturnType<typeof Form.useForm<EmailBindSchema>>;
  onSubmit: (values: EmailBindSchema) => void;
};

export const EmailBindForm = ({ form, onSubmit }: EmailBindFormProps) => {
  const { t } = useTranslation('info');

  return (
    <BindDetailsForm<EmailBindSchema>
      description={
        <>
          {t('bindEmailDetailsLine1')}
          <br />
          {t('bindEmailDetailsLine2')}
        </>
      }
      form={form}
      onSubmit={onSubmit}
      submitLabel={t('bindEmailButton')}
    >
      <Form.Input
        name="email"
        inputProps={{ placeholder: t('emailPlaceholder') }}
        errorVariant="snackbar"
      />
    </BindDetailsForm>
  );
};
