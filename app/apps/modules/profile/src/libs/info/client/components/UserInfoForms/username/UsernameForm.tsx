'use client';

import { Form } from '@rush88/ui';
import { useTranslation } from 'react-i18next';

import { createUsernameSchema, type UsernameSchema } from './usernameSchema';
import { UserInfoForm } from '../UserInfoForm';

type UsernameFormProps = {
  data: string;
};

export const UsernameForm = ({ data }: UsernameFormProps) => {
  const { t } = useTranslation('info');

  const form = Form.useForm<UsernameSchema>({
    zodSchema: createUsernameSchema(t),
    defaultValues: {
      username: data,
    },
  });

  return (
    <UserInfoForm
      form={form}
      submitLabel={t('save')}
      submitClassName="h-10.5 w-full max-md:mt-6 md:mb-4 md:w-31"
    >
      <Form.Input
        className="flex-1"
        name="username"
        label={t('username')}
        errorPosition="absolute"
      />
    </UserInfoForm>
  );
};
