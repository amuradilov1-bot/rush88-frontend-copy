import type { AuthTokens, JsonData } from '@rush88/shared-types';
import { getExpiresAt } from '@rush88/utils';
import { AUTH_API_BASE_URL } from './baseUrl';
import { fetchWrapper } from '../../fetch';

type RefreshTokenResponse = {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  session_uuid: string;
  token_type: string;
};

export const refreshAccessToken = async (
  refreshToken: string,
): Promise<AuthTokens | null> => {
  const response = await fetchWrapper<JsonData<RefreshTokenResponse>>(
    `${AUTH_API_BASE_URL}/refresh`,
    {
      method: 'POST',
      body: { refresh_token: refreshToken },
    },
  );

  return {
    accessToken: response.data.access_token,
    refreshToken: response.data.refresh_token,
    expiresIn: response.data.expires_in,
    sessionUuid: response.data.session_uuid,
    tokenType: response.data.token_type,
    accessTokenExpires: getExpiresAt(response.data.expires_in),
  };
};
