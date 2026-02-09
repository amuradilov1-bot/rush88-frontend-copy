import { fetchWrapper } from '../../fetchWrapper';
import { AUTH_API_BASE_URL } from './baseUrl';

export const OtpSendType = {
  Sms: 'Sms',
  Mail: 'Mail',
} as const;

export type OtpSendType = (typeof OtpSendType)[keyof typeof OtpSendType];

export async function sendOtp(emailOrPhone: string, type: OtpSendType) {
  return fetchWrapper(`${AUTH_API_BASE_URL}/auth/otp/send`, {
    method: 'POST',
    body: { email_or_phone: emailOrPhone, type },
  });
}
