'use client';

import { Form } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import { lazy, useState, Suspense } from 'react';

import { InfoModalLoading } from '../../InfoModalLoading';
import { createEmailSchema, type EmailSchema } from './emailSchema';
import { UserInfoForm } from '../UserInfoForm';

type EmailFormProps = {
  data: string;
  isVerified: boolean;
};

const EmailVerificationModal = lazy(() =>
  import('./EmailVerificationModal').then(module => ({
    default: module.EmailVerificationModal,
  })),
);

export const EmailForm = ({ data, isVerified }: EmailFormProps) => {
  const { t } = useTranslation('info');
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);

  const form = Form.useForm<EmailSchema>({
    zodSchema: createEmailSchema(t),
    defaultValues: {
      email: data,
    },
  });

  return (
    <>
      <UserInfoForm
        form={form}
        submitLabel={t('change')}
        verification={{
          isVerified,
          onClick: () => setIsVerificationModalOpen(true),
          label: t('verify'),
          verifiedLabel: t('verified'),
        }}
      >
        <Form.Input
          name="email"
          label={t('email')}
          className="mb-4 flex-1"
          errorPosition="absolute"
        />
      </UserInfoForm>

      {isVerificationModalOpen && (
        <Suspense fallback={<InfoModalLoading />}>
          <EmailVerificationModal
            isVisible
            onClose={() => setIsVerificationModalOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
};
