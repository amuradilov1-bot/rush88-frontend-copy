import { z } from 'zod';
import { AuthLoginMethod } from '@casino/api';
import { AuthFormValidationMessages } from '../types';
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
  const phoneSchema = getPhoneSchema(messages);

  return getAuthObjectSchemaByLoginMethod({
    loginMethod,
    emailSchema,
    phoneSchema,
    passwordSchema,
    messages,
  });
};

export type SignUpSchema = z.infer<ReturnType<typeof signUpSchema>>;
