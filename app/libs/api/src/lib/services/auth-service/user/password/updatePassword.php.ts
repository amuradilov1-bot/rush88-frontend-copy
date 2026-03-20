import { fetchWrapper } from '../../../../fetch/fetchWrapper';
import { AUTH_SERVICE_BASE_URL } from '../../config';
import type { TokenProvider } from '../../../../tokenProvider';

export type UpdatePasswordParams = {
  current_password?: string;
  password?: string;
  password_confirmation?: string;
};

export const updatePassword = async (
  params: UpdatePasswordParams,
  tokenProvider?: TokenProvider,
): Promise<unknown> => {
  const headers: Record<string, string> = {};

  if (tokenProvider) {
    const token = await tokenProvider.getAccessToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetchWrapper(
    `${AUTH_SERVICE_BASE_URL}/auth-service/v2/user/password`,
    {
      method: 'PATCH',
      body: params,
      headers: Object.keys(headers).length > 0 ? headers : undefined,
    },
  );

  return normalizer(response);
};

export const normalizer = (data: unknown): unknown => {
  return data;
};
