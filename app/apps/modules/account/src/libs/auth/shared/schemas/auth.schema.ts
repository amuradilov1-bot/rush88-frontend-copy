import { AuthLoginMethod } from '@rush88/api';
import {
  AuthFormValidationMessages,
  AuthMode,
  AuthSigningProcessMethod,
} from '../types';
import type { SignInSchema } from './signInSchema';
import type { SignUpSchema } from './signUpSchema';
import { signInSchema } from './signInSchema';
import { signUpSchema } from './signUpSchema';

export const authSchema = ({
  mode,
  loginMethod,
  signingProcessMethod,
  messages,
}: {
  mode: AuthMode;
  loginMethod: AuthLoginMethod;
  signingProcessMethod: AuthSigningProcessMethod;
  messages?: Partial<AuthFormValidationMessages>;
}) =>
  mode === AuthMode.signIn
    ? signInSchema({ loginMethod, signingProcessMethod, messages })
    : signUpSchema({ loginMethod, messages });

export type { SignInSchema } from './signInSchema';
export type { SignUpSchema } from './signUpSchema';
export type AuthSchema = SignUpSchema | SignInSchema;
