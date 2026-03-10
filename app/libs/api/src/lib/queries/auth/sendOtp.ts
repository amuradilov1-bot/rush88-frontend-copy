import { fetchWrapper } from '../../fetch';
import { AUTH_API_BASE_URL } from './baseUrl';
import { OtpSendType } from './types';

export const sendOtp = async (emailOrPhone: string, type: OtpSendType) =>
  fetchWrapper(`${AUTH_API_BASE_URL}/auth/otp/send`, {
    method: 'POST',
    body: { email_or_phone: emailOrPhone, type },
  });
