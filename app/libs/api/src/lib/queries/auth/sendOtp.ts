import { fetchWrapper } from '../../fetch';
import { AUTH_API_BASE_URL } from './baseUrl';
import { OtpSendType } from './types';

export async function sendOtp(emailOrPhone: string, type: OtpSendType) {
  return fetchWrapper(`${AUTH_API_BASE_URL}/auth/otp/send`, {
    method: 'POST',
    body: { email_or_phone: emailOrPhone, type },
  });
}
