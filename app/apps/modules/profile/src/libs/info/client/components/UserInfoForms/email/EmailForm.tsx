'use client';

import { Form } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import { lazy, useState, Suspense } from 'react';
import { useClientUserQuery } from '../../hooks/useClientUserQuery';
import { useClientPatchUserMutation } from '../../hooks/useClientPatchUserMutation';

import { InfoModalLoading } from '../../InfoModalLoading';
import { createEmailSchema, type EmailSchema } from './emailSchema';
import { UserInfoForm } from '../UserInfoForm';
import { getRequiredProfileFields } from '../../../../shared';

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

  const { data: user } = useClientUserQuery();
  const patchUserMutation = useClientPatchUserMutation();

  const form = Form.useForm<EmailSchema>({
    zodSchema: createEmailSchema(t),
    defaultValues: {
      email: data,
    },
  });

  const handleSubmit = async (formData: EmailSchema) => {
    await patchUserMutation.mutateAsync({
      ...(user ? getRequiredProfileFields(user) : {}),
      email: formData.email,
    });
  };

  return (
    <>
      <UserInfoForm
        form={form}
        onSubmit={handleSubmit}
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
          inputProps={{ type: 'email' }}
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
