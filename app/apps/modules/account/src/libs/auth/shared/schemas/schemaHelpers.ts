import { z } from 'zod';
import { AuthLoginMethod } from '@rush88/api';
import { getRequiredPasswordValidator } from '@rush88/utils';
import { AuthFormValidationMessages } from '../types';
import {
  getRequiredEmailValidator,
  getRequiredPhoneValidator,
} from '@/libs/common/shared/utils';
import { DEFAULT_VALIDATION_MESSAGES } from './validationMessages';

export const getPasswordSchema = (
  messages?: Partial<AuthFormValidationMessages>,
) =>
  getRequiredPasswordValidator({
    required:
      messages?.passwordRequired ??
      DEFAULT_VALIDATION_MESSAGES.passwordRequired,
    minLength: messages?.passwordMin ?? DEFAULT_VALIDATION_MESSAGES.passwordMin,
    maxLength: messages?.passwordMax ?? DEFAULT_VALIDATION_MESSAGES.passwordMax,
    uppercase:
      messages?.passwordUppercase ??
      DEFAULT_VALIDATION_MESSAGES.passwordUppercase,
    lowercase:
      messages?.passwordLowercase ??
      DEFAULT_VALIDATION_MESSAGES.passwordLowercase,
    digit: messages?.passwordDigit ?? DEFAULT_VALIDATION_MESSAGES.passwordDigit,
    specialChar:
      messages?.passwordSpecialChar ??
      DEFAULT_VALIDATION_MESSAGES.passwordSpecialChar,
  });

export const getOptionalPasswordSchema = (
  messages?: Partial<AuthFormValidationMessages>,
) => z.union([getPasswordSchema(messages).optional(), z.literal('')]);

export const getEmailSchema = (
  messages?: Partial<AuthFormValidationMessages>,
) =>
  getRequiredEmailValidator({
    required:
      messages?.emailRequired ?? DEFAULT_VALIDATION_MESSAGES.emailRequired,
    invalid: messages?.emailInvalid ?? DEFAULT_VALIDATION_MESSAGES.emailInvalid,
  });

export const getPhoneSchema = (
  messages?: Partial<AuthFormValidationMessages>,
) =>
  getRequiredPhoneValidator({
    required:
      messages?.phoneRequired ?? DEFAULT_VALIDATION_MESSAGES.phoneRequired,
    invalid: messages?.phoneInvalid ?? DEFAULT_VALIDATION_MESSAGES.phoneInvalid,
  });

export const getAuthObjectSchemaByLoginMethod = ({
  loginMethod,
  emailSchema,
  phoneSchema,
  passwordSchema,
  messages,
}: {
  loginMethod: AuthLoginMethod;
  emailSchema: z.ZodTypeAny;
  phoneSchema: z.ZodTypeAny;
  passwordSchema: z.ZodTypeAny;
  messages?: Partial<AuthFormValidationMessages>;
}) =>
  loginMethod === AuthLoginMethod.email
    ? z.object({
        email: emailSchema,
        phone: z.string().optional(),
        countryCode: z.string().optional(),
        password: passwordSchema,
      })
    : z.object({
        phone: phoneSchema,
        email: z.string().optional(),
        countryCode: z
          .string()
          .min(
            2,
            messages?.countryCodeRequired ??
              DEFAULT_VALIDATION_MESSAGES.countryCodeRequired,
          ),
        password: passwordSchema,
      });
