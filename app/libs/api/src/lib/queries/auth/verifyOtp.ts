import { fetchWrapper } from '../../fetchWrapper';
import { AUTH_API_BASE_URL } from './baseUrl';
import { AuthLoginMethod } from './types';

export async function verifyOtp(
  emailOrPhone: string,
  code: string,
  type: AuthLoginMethod,
) {
  const endpoint =
    type === AuthLoginMethod.email ? '/email/verify' : '/phone/verify';
  return fetchWrapper(`${AUTH_API_BASE_URL}${endpoint}`, {
    method: 'POST',
    body: { email_or_phone: emailOrPhone, code },
  });
}
