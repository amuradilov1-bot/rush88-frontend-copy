import { z } from 'zod';
import { AuthFormValidationMessages, AuthLoginMethod } from '../types';
import {
  getEmailSchema,
  getAuthObjectSchemaByLoginMethod,
  getPasswordSchema,
  getPhoneSchema,
} from './schemaHelpers';

export const signUpSchema = ({
  loginMethod,
  messages,
}: {
  loginMethod: AuthLoginMethod;
  messages?: Partial<AuthFormValidationMessages>;
}) => {
  const passwordSchema = getPasswordSchema(messages);
  const emailSchema = getEmailSchema(messages);
  const phoneSchema = getPhoneSchema();

  return getAuthObjectSchemaByLoginMethod({
    loginMethod,
    emailSchema,
    phoneSchema,
    passwordSchema,
  });
};

export type SignUpSchema = z.infer<ReturnType<typeof signUpSchema>>;
