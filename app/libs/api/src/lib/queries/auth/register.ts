import { AuthResponse } from './types';
import { AUTH_API_BASE_URL } from './baseUrl';
import { fetchWrapper } from '../../fetch';

export const register = async (data: {
  email?: string;
  phone?: string;
  password: string;
}): Promise<AuthResponse> =>
  fetchWrapper<AuthResponse>(`${AUTH_API_BASE_URL}/register`, {
    method: 'POST',
    body: {
      email: data.email,
      phone: data.phone,
      password: data.password,
      // TODO: add this from GeoLocation service
      country_id: 1,
    },
  });
