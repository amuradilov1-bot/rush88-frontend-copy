import { authFetch, type AuthFetchOptions } from '../../fetch';
import { AUTH_API_BASE_URL } from './baseUrl';

export const logout = async (
  options?: Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>,
): Promise<void> => {
  await authFetch(`${AUTH_API_BASE_URL}/logout`, {
    method: 'POST',
    ...options,
  });
};
