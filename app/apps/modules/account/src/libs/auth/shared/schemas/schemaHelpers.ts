import { z } from 'zod';
import { AuthFormValidationMessages, AuthLoginMethod } from '../types';
import {
  getRequiredEmailValidator,
  getRequiredPhoneValidator,
  getRequiredPasswordValidator,
} from '../../../common/shared/utils';

export const getPasswordSchema = (
  messages?: Partial<AuthFormValidationMessages>,
) =>
  getRequiredPasswordValidator({
    required: messages?.passwordRequired ?? 'Password is required',
    minLength: messages?.passwordMin ?? 'Use at least 8 characters',
  });

export const getOptionalPasswordSchema = (
  messages?: Partial<AuthFormValidationMessages>,
) => z.union([getPasswordSchema(messages).optional(), z.literal('')]);

export const getEmailSchema = (
  messages?: Partial<AuthFormValidationMessages>,
) =>
  getRequiredEmailValidator({
    required: messages?.emailRequired ?? 'Email address is required',
    invalid: messages?.emailInvalid ?? 'Enter a valid email address',
  });

export const getPhoneSchema = () => getRequiredPhoneValidator();

export const getAuthObjectSchemaByLoginMethod = ({
  loginMethod,
  emailSchema,
  phoneSchema,
  passwordSchema,
}: {
  loginMethod: AuthLoginMethod;
  emailSchema: z.ZodTypeAny;
  phoneSchema: z.ZodTypeAny;
  passwordSchema: z.ZodTypeAny;
}) =>
  loginMethod === AuthLoginMethod.email
    ? z.object({
        email: emailSchema,
        phone: z.string().optional(),
        password: passwordSchema,
      })
    : z.object({
        phone: phoneSchema,
        email: z.string().optional(),
        password: passwordSchema,
      });
