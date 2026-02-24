'use client';

import { Form, Text, Button } from '@rush88/ui';
import type { FieldValues, UseFormReturn } from 'react-hook-form';
import { useCommunicationModal } from './CommunicationModalContext';
import { useTranslation } from 'react-i18next';

type BindDetailsFormProps<T extends FieldValues> = {
  description: React.ReactNode;
  form: UseFormReturn<T>;
  onSubmit: (values: T) => void;
  submitLabel: string;
  children: React.ReactNode;
};

export const BindDetailsForm = <T extends FieldValues>({
  description,
  form,
  onSubmit,
  submitLabel,
  children,
}: BindDetailsFormProps<T>) => {
  const { closeModal } = useCommunicationModal();
  const { t } = useTranslation('info');

  return (
    <>
      <Text variant="bodySm" className="text-white">
        {description}
      </Text>

      <Form.Provider
        form={form}
        onSubmit={onSubmit}
        className="flex flex-col gap-6"
      >
        {children}
        <div className="flex items-center justify-center gap-6">
          <Form.Submit>{submitLabel}</Form.Submit>
          <Button type="button" variant="secondary" onClick={closeModal}>
            {t('cancel')}
          </Button>
        </div>
      </Form.Provider>
    </>
  );
};
