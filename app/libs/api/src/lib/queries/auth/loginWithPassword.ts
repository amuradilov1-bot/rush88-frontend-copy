import { AuthResponse } from './types';
import { AUTH_API_BASE_URL } from './baseUrl';
import { fetchWrapper } from '../../fetch';

export const loginWithPassword = async (
  emailOrPhone: string,
  password: string,
): Promise<AuthResponse> =>
  fetchWrapper<AuthResponse>(`${AUTH_API_BASE_URL}/attempt`, {
    method: 'POST',
    body: { email_or_phone: emailOrPhone, password },
  });
