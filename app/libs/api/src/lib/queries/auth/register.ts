import { fetchWrapper } from '../../fetchWrapper';
import { AuthResponse } from './types';
import { AUTH_API_BASE_URL } from './baseUrl';

export async function register(data: {
  email?: string;
  phone?: string;
  password: string;
}): Promise<AuthResponse> {
  return fetchWrapper<AuthResponse>(`${AUTH_API_BASE_URL}/register`, {
    method: 'POST',
    body: {
      email: data.email,
      phone: data.phone,
      password: data.password,
      // TODO: add this from GeoLocation service
      country_id: 1,
    },
  });
}
