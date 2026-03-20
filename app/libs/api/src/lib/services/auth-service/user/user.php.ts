import { authFetchWithRetry } from '../../../fetch/authFetch';
import { AUTH_SERVICE_BASE_URL } from '../config';
import type { AuthFetchOptions } from '../../../fetch';
import type { User, UserResponse } from './user.types';

export const getUser = async (options?: AuthFetchOptions): Promise<User> => {
  const response = await authFetchWithRetry<UserResponse>(
    `${AUTH_SERVICE_BASE_URL}/auth-service/v1/user`,
    {
      method: 'GET',
      ...options,
    },
  );

  return normalizer(response);
};

export const normalizer = (data: UserResponse | null | undefined): User => {
  if (typeof data === 'object' && data != null) {
    return data.user;
  }
  throw new Error('Invalid user data format');
};

export const patchUser = async (
  data: Partial<User>,
  options?: AuthFetchOptions,
) => {
  return authFetchWithRetry(`${AUTH_SERVICE_BASE_URL}/auth-service/v1/user`, {
    method: 'PATCH',
    body: data,
    ...options,
  });
};
