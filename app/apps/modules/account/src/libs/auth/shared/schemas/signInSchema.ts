import { z } from 'zod';
import { AuthLoginMethod } from '@casino/api';
import { AuthFormValidationMessages, AuthSigningProcessMethod } from '../types';
import {
  getEmailSchema,
  getAuthObjectSchemaByLoginMethod,
  getOptionalPasswordSchema,
  getPasswordSchema,
  getPhoneSchema,
} from './schemaHelpers';

export const signInSchema = ({
  loginMethod,
  signingProcessMethod,
  messages,
}: {
  loginMethod: AuthLoginMethod;
  signingProcessMethod: AuthSigningProcessMethod;
  messages?: Partial<AuthFormValidationMessages>;
}) => {
  const passwordSchema =
    signingProcessMethod === AuthSigningProcessMethod.password
      ? getPasswordSchema(messages)
      : getOptionalPasswordSchema(messages);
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

export type SignInSchema = z.infer<ReturnType<typeof signInSchema>>;
