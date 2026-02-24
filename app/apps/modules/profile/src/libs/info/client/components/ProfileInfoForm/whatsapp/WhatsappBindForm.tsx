'use client';

import { Form } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import type { WhatsappBindSchema } from './bindWhatsappSchema';
import { BindDetailsForm } from '../BindDetailsForm';

type WhatsappBindFormProps = {
  form: ReturnType<typeof Form.useForm<WhatsappBindSchema>>;
  onSubmit: (values: WhatsappBindSchema) => void;
};

export const WhatsappBindForm = ({ form, onSubmit }: WhatsappBindFormProps) => {
  const { t } = useTranslation('info');

  return (
    <BindDetailsForm<WhatsappBindSchema>
      description={t('bindWhatsappDetails')}
      form={form}
      onSubmit={onSubmit}
      submitLabel={t('bindWhatsappButton')}
    >
      <Form.PhoneNumberInput
        name="whatsappNumber"
        countryCodeName="whatsappCountryCode"
        errorVariant="snackbar"
        submitButtonProps={{ className: 'hidden' }}
        className="mb-0"
      />
    </BindDetailsForm>
  );
};
