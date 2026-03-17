'use client';

import { Form } from '@casino/ui';
import { useTranslation } from 'react-i18next';
import { parsePhoneNumber } from '@casino/utils';
import { lazy, useState, Suspense } from 'react';
import { useClientUserQuery } from '../../hooks/useClientUserQuery';
import { useClientPatchUserMutation } from '../../hooks/useClientPatchUserMutation';

import { InfoModalLoading } from '../../InfoModalLoading';
import { createPhoneSchema, type PhoneSchema } from './phoneSchema';
import { UserInfoForm } from '../UserInfoForm';
import { getRequiredProfileFields } from '../../../../shared';

type PhoneFormProps = {
  data: string;
  isVerified: boolean;
};

const PhoneVerificationModal = lazy(() =>
  import('./PhoneVerificationModal').then(module => ({
    default: module.PhoneVerificationModal,
  })),
);

export const PhoneForm = ({ data, isVerified }: PhoneFormProps) => {
  const { t } = useTranslation('info');
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);

  const { data: user } = useClientUserQuery();
  const patchUserMutation = useClientPatchUserMutation();

  const phoneNumber = parsePhoneNumber(data);

  const form = Form.useForm<PhoneSchema>({
    zodSchema: createPhoneSchema(t),
    defaultValues: {
      phone: phoneNumber?.number ?? '',
      countryCode: phoneNumber?.country ?? '',
    },
  });

  return (
    <>
      <UserInfoForm
        form={form}
        onSubmit={async formData => {
          await patchUserMutation.mutateAsync({
            ...(user ? getRequiredProfileFields(user) : {}),
            phone: formData.phone,
          });
        }}
        submitLabel={t('change')}
        verification={{
          isVerified,
          onClick: () => setIsVerificationModalOpen(true),
          label: t('verify'),
          verifiedLabel: t('verified'),
        }}
      >
        <Form.PhoneNumberInput
          name="phone"
          label={t('phone')}
          className="mb-4 flex-1"
          countryCodeName="countryCode"
          errorPosition="absolute"
          submitButtonProps={{ className: 'hidden' }}
        />
      </UserInfoForm>

      {isVerificationModalOpen && (
        <Suspense fallback={<InfoModalLoading />}>
          <PhoneVerificationModal
            isVisible
            onClose={() => setIsVerificationModalOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
};
