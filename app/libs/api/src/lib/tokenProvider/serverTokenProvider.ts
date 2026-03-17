// Note: auth() must be passed in to avoid circular dependency with @casino/auth
// Each app has its own auth() instance from NextAuth setup

import type { TokenProvider } from './types';

type ServerTokenProviderOptions = {
  auth: () => Promise<{
    user?: { auth?: { accessToken?: string; refreshToken?: string } };
  } | null>;
};

export const createServerTokenProvider = (
  options: ServerTokenProviderOptions,
): { provider: TokenProvider; resetCache: () => void } => {
  let cachedSession: Awaited<ReturnType<typeof options.auth>> | null = null;

  const getSession = async () => {
    if (!cachedSession) {
      cachedSession = await options.auth();
    }
    return cachedSession;
  };

  const provider: TokenProvider = {
    getAccessToken: async () => {
      const session = await getSession();
      return session?.user?.auth?.accessToken ?? null;
    },
    getRefreshToken: async () => {
      const session = await getSession();
      return session?.user?.auth?.refreshToken ?? null;
    },
    onTokenRefreshed: async () => {
      cachedSession = null;
    },
  };

  return {
    provider,
    resetCache: () => {
      cachedSession = null;
    },
  };
};
