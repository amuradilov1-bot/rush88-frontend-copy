'use client';

import { Form, Input } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import { useClientUserQuery } from '../../hooks/useClientUserQuery';
import { useClientPatchUserMutation } from '../../hooks/useClientPatchUserMutation';

import { createKycSchema, type KycSchema } from './kycSchema';
import { UserInfoForm } from '../UserInfoForm';
import { getRequiredProfileFields } from '../../../../shared';

type KycFormProps = {
  data: string;
  isVerified: boolean;
};

export const KycForm = ({ data, isVerified }: KycFormProps) => {
  const { t } = useTranslation('info');

  const { data: user } = useClientUserQuery();
  const patchUserMutation = useClientPatchUserMutation();

  const form = Form.useForm<KycSchema>({
    zodSchema: createKycSchema(t),
    defaultValues: {
      kycVerification: data,
    },
  });

  return (
    <UserInfoForm
      form={form}
      onSubmit={async formData => {
        await patchUserMutation.mutateAsync({
          ...(user ? getRequiredProfileFields(user) : {}),
          kyc_level_type: formData.kycVerification,
        });
      }}
      submitLabel={t('save')}
      verification={{
        isVerified,
        onClick: () => {
          // TODO: hook up KYC verification flow
        },
        label: t('verify'),
        verifiedLabel: t('verified'),
      }}
    >
      <Form.Input
        type={Input.Password}
        className="flex-1"
        name="kycVerification"
        label={t('kycVerification')}
        errorPosition="absolute"
        inputProps={{ placeholder: t('kycVerificationPlaceholder') }}
      />
    </UserInfoForm>
  );
};
