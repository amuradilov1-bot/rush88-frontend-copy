'use client';

import { Form } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import type { BindTelegramSchema } from './bindTelegramSchema';
import { BindDetailsForm } from '../BindDetailsForm';

type TelegramBindFormProps = {
  form: ReturnType<typeof Form.useForm<BindTelegramSchema>>;
  onSubmit: (values: BindTelegramSchema) => void;
};

export const TelegramBindForm = ({ form, onSubmit }: TelegramBindFormProps) => {
  const { t } = useTranslation('info');

  return (
    <BindDetailsForm<BindTelegramSchema>
      description={
        <>
          {t('bindTelegramDetailsLine1')}
          <br />
          {t('bindTelegramDetailsLine2')}
        </>
      }
      form={form}
      onSubmit={onSubmit}
      submitLabel={t('bindTelegramButton')}
    >
      <Form.Input
        name="telegramUsername"
        inputProps={{ placeholder: t('usernamePlaceholder') }}
        errorVariant="snackbar"
      />
    </BindDetailsForm>
  );
};
