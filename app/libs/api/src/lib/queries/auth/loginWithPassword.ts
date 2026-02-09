import { fetchWrapper } from '../../fetchWrapper';
import { AuthResponse } from './types';
import { AUTH_API_BASE_URL } from './baseUrl';

export async function loginWithPassword(
  emailOrPhone: string,
  password: string,
): Promise<AuthResponse> {
  return fetchWrapper<AuthResponse>(`${AUTH_API_BASE_URL}/attempt`, {
    method: 'POST',
    body: { email_or_phone: emailOrPhone, password },
  });
}
