import { fetchWrapper } from '../../fetchWrapper';
import { AUTH_API_BASE_URL } from './baseUrl';
import { AuthLoginMethod, AuthResponse } from './types';

export async function loginWithOtp(
  emailOrPhone: string,
  otp: string,
  type: AuthLoginMethod,
): Promise<AuthResponse> {
  return fetchWrapper<AuthResponse>(`${AUTH_API_BASE_URL}/auth/otp/login`, {
    method: 'POST',
    body: { email_or_phone: emailOrPhone, otp, type },
  });
}
