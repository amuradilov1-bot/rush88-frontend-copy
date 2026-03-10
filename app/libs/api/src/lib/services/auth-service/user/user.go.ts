import { AUTH_SERVICE_BASE_URL } from '../config';
import { normalizer, type User } from './user.php';
import { fetchWrapper } from '../../../fetch/fetchWrapper';

export const getUser = async (): Promise<User> => {
  const response = await fetchWrapper<unknown>(
    `${AUTH_SERVICE_BASE_URL}/auth-service/v2/user`,
    {
      method: 'GET',
    },
  );

  return normalizer(response);
};
