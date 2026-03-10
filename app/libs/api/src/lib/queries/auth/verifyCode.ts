import { authFetch, type AuthFetchOptions } from '../../fetch';
import { AUTH_API_BASE_URL } from './baseUrl';
import { AuthLoginMethod } from './types';

export const verifyCode = async (
  emailOrPhone: string,
  code: string,
  type: AuthLoginMethod,
  options?: Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>,
) => {
  const endpoint =
    type === AuthLoginMethod.email ? '/email/verify' : '/phone/verify';

  const baseBody = {
    code,
  };

  const body =
    type === AuthLoginMethod.email
      ? { ...baseBody, email: emailOrPhone }
      : { ...baseBody, phone_number: emailOrPhone };

  return authFetch(`${AUTH_API_BASE_URL}${endpoint}`, {
    method: 'POST',
    body,
    ...options,
  });
};
