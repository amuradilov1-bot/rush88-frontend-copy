'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import { Form, Input } from '@rush88/ui';
import {
  updatePassword,
  createClientTokenProvider,
  isApiError,
} from '@rush88/api';
import {
  passwordChangeSchema,
  PasswordChangeSchema,
} from './passwordChangeSchema';

const PassChangeImg = '/images/settings-password-change-img.png';

export const SettingsPasswordChange = () => {
  const { t } = useTranslation('common');
  const tokenProvider = createClientTokenProvider();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: 'success' | 'error';
  } | null>(null);

  const form = Form.useForm<PasswordChangeSchema>({
    zodSchema: passwordChangeSchema(t),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      repeatNewPassword: '',
    },
  });

  const handleConfirm = async (data: PasswordChangeSchema) => {
    setLoading(true);
    setMessage(null);

    try {
      await updatePassword(
        {
          current_password: data.currentPassword,
          password: data.newPassword,
          password_confirmation: data.repeatNewPassword,
        },
        tokenProvider,
      );

      setMessage({
        text: t('changePassword.password_updated_successfully'),
        type: 'success',
      });
      form.reset();
    } catch (error: unknown) {
      console.error('Error updating password:', error);
      const errorMessage = isApiError(error)
        ? error.message
        : t('changePassword.an_error_occurred_please_try_again');

      setMessage({
        text: errorMessage,
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-black-700 border-b pb-5">
      <div className="bg-tertiary-340 mb-2 flex w-full items-center gap-3.5 rounded-t-md px-3.5 py-2 md:mb-4.5 md:bg-transparent md:p-0">
        <div className="border-primary-320 flex h-11 w-9 overflow-hidden rounded-[2px] border md:hidden">
          <Image
            src={PassChangeImg}
            alt={t('changePassword.title')}
            width={37}
            height={44}
          />
        </div>
        <h3 className="text-[13px] font-semibold text-white md:text-lg">
          {t('changePassword.title')}
        </h3>
      </div>

      <div className="flex gap-7.5">
        <div className="border-primary-320 hidden h-39 w-33 overflow-hidden rounded-sm border md:flex">
          <Image
            src={PassChangeImg}
            alt={t('changePassword.title')}
            width={132}
            height={156}
          />
        </div>

        <div className="flex w-full flex-col gap-4 md:max-w-80">
          <Form.Provider form={form} onSubmit={handleConfirm}>
            <Form.Input
              name="currentPassword"
              label={t('changePassword.current_password')}
              type={Input.Password}
              inputProps={{
                placeholder: t('changePassword.current_password'),
              }}
            />

            <Form.Input
              name="newPassword"
              label={t('changePassword.new_password')}
              type={Input.Password}
              inputProps={{
                placeholder: t('changePassword.new_password'),
              }}
            />

            <Form.Input
              name="repeatNewPassword"
              label={t('changePassword.repeat_new_password')}
              type={Input.Password}
              inputProps={{
                placeholder: t('changePassword.repeat_new_password'),
              }}
            />

            {message && (
              <p
                className={`text-sm ${message.type === 'success' ? 'text-green-500' : 'text-danger-500'}`}
              >
                {message.text}
              </p>
            )}

            <div className="mt-4 flex justify-center md:justify-start">
              <Form.Submit
                variant="primary"
                size="md"
                disabled={loading}
                vector
              >
                {loading
                  ? t('changePassword.confirming')
                  : t('changePassword.confirm')}
              </Form.Submit>
            </div>
          </Form.Provider>
        </div>
      </div>
    </div>
  );
};
