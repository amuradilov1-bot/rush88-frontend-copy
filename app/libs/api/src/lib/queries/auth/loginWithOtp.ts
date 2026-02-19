import { fetchWrapper } from '../../fetch';
import { AUTH_API_BASE_URL } from './baseUrl';
import { OtpSendType, AuthResponse } from './types';

export async function loginWithOtp(
  emailOrPhone: string,
  otp: string,
  type: OtpSendType,
): Promise<AuthResponse> {
  return fetchWrapper<AuthResponse>(`${AUTH_API_BASE_URL}/auth/otp/login`, {
    method: 'POST',
    body: { email_or_phone: emailOrPhone, otp, type },
  });
}
