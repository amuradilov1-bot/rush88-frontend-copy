import { fetchWrapper } from '../../../fetch/fetchWrapper';
import { AUTH_SERVICE_BASE_URL } from '../config';

export type User = {
  name: string;
  email: string;
};

export const getUser = async (): Promise<User> => {
  const response = await fetchWrapper<unknown>(
    `${AUTH_SERVICE_BASE_URL}/auth-service/v1/user`,
    {
      method: 'GET',
    },
  );

  return normalizer(response);
};

export const normalizer = (data: unknown): User => {
  if (typeof data === 'object' && data !== null) {
    return data as User;
  }
  throw new Error('Invalid user data format');
};
