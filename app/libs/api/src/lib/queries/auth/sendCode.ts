import { authFetch, type AuthFetchOptions } from '../../fetch';
import { AUTH_API_BASE_URL } from './baseUrl';
import { AuthLoginMethod } from './types';

export const sendCode = async (
  emailOrPhone: string,
  type: AuthLoginMethod,
  options?: Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>,
) => {
  const endpoint =
    type === AuthLoginMethod.email ? '/email/send-code' : '/phone/send-code';

  const body =
    type === AuthLoginMethod.email
      ? { email: emailOrPhone }
      : { phone_number: emailOrPhone };

  return authFetch(`${AUTH_API_BASE_URL}${endpoint}`, {
    method: 'POST',
    body,
    ...options,
  });
};
