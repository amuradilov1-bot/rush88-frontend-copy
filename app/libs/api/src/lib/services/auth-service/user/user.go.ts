import { AUTH_SERVICE_BASE_URL } from '../config';
import { normalizer } from './user.php';
import { authFetchWithRetry } from '../../../fetch/authFetch';
import type { AuthFetchOptions } from '../../../fetch';
import type { UserResponse } from './user.types';
import type { User } from './user.types';

export const getUser = async (options?: AuthFetchOptions): Promise<User> => {
  const response = await authFetchWithRetry<UserResponse>(
    `${AUTH_SERVICE_BASE_URL}/auth-service/v2/user`,
    {
      method: 'GET',
      ...options,
    },
  );

  return normalizer(response);
};

export const patchUser = async (
  data: Partial<User>,
  options?: AuthFetchOptions,
) => {
  return authFetchWithRetry(`${AUTH_SERVICE_BASE_URL}/auth-service/v2/user`, {
    method: 'PATCH',
    body: data,
    ...options,
  });
};
