import { AuthTokens } from '@rush88/shared-types';

export type TokenProvider = {
  getAccessToken: () => Promise<string | null>;
  getRefreshToken: () => Promise<string | null>;
  onTokenRefreshed?: (tokens: AuthTokens) => Promise<void>;
};
