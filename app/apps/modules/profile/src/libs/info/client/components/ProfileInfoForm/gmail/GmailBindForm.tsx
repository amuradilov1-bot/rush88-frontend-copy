'use client';

import { Form } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import type { GmailBindSchema } from './bindGmailSchema';
import { BindDetailsForm } from '../BindDetailsForm';

type GmailBindFormProps = {
  form: ReturnType<typeof Form.useForm<GmailBindSchema>>;
  onSubmit: (values: GmailBindSchema) => void;
};

export const GmailBindForm = ({ form, onSubmit }: GmailBindFormProps) => {
  const { t } = useTranslation('info');

  return (
    <BindDetailsForm<GmailBindSchema>
      description={
        <>
          {t('bindEmailDetailsLine1')}
          <br />
          {t('bindEmailDetailsLine2')}
        </>
      }
      form={form}
      onSubmit={onSubmit}
      submitLabel={t('bindGmailButton')}
    >
      <Form.Input
        name="gmail"
        inputProps={{ placeholder: t('gmailPlaceholder') }}
        errorVariant="snackbar"
      />
    </BindDetailsForm>
  );
};
