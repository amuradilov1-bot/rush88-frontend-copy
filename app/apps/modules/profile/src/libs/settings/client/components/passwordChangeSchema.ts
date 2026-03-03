import { z } from 'zod';
import type { TFunction } from 'i18next';
import { getRequiredPasswordValidator } from '@rush88/utils';

export const passwordChangeSchema = (t: TFunction<'common'>) =>
  z
    .object({
      currentPassword: z
        .string()
        .min(1, t('changePassword.current_password_required')),
      newPassword: getRequiredPasswordValidator({
        required: t('changePassword.password_required'),
        minLength: t('changePassword.password_min'),
        maxLength: t('changePassword.password_max'),
        uppercase: t('changePassword.password_uppercase'),
        lowercase: t('changePassword.password_lowercase'),
        digit: t('changePassword.password_digit'),
        specialChar: t('changePassword.password_special_char'),
      }),
      repeatNewPassword: z
        .string()
        .min(1, t('changePassword.repeat_password_required')),
    })
    .refine(data => data.newPassword === data.repeatNewPassword, {
      message: t('changePassword.passwords_do_not_match'),
      path: ['repeatNewPassword'],
    });

export type PasswordChangeSchema = z.infer<
  ReturnType<typeof passwordChangeSchema>
>;
