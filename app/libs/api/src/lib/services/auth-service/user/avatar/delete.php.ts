import { fetchWrapper } from '../../../../fetch/fetchWrapper';
import { AUTH_SERVICE_BASE_URL } from '../../config';

export const deleteAvatar = async (): Promise<unknown> => {
  const response = await fetchWrapper(
    `${AUTH_SERVICE_BASE_URL}/auth-service/v1/user/avatar`,
    {
      method: 'DELETE',
    },
  );

  return normalizer(response);
};

export const normalizer = (data: unknown): unknown => {
  return data;
};
