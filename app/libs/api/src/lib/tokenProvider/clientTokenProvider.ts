'use client';

import { useMemo } from 'react';
import { getSession, useSession } from 'next-auth/react';
import type { AuthTokens } from '@casino/shared-types';
import { TokenProvider } from './types';

// Cache to avoid multiple getSession() calls
let sessionCache: { session: unknown; timestamp: number } | null = null;
const CACHE_TTL_5_SECONDS = 5_000;

type SessionWithAuth = {
  user?: {
    auth?: {
      accessToken?: string;
      refreshToken?: string;
    };
  };
} | null;

const getCachedSession = async (): Promise<SessionWithAuth> => {
  const now = Date.now();
  if (sessionCache && now - sessionCache.timestamp < CACHE_TTL_5_SECONDS) {
    return sessionCache.session as SessionWithAuth;
  }
  const session = await getSession();
  sessionCache = { session, timestamp: now };
  return session as SessionWithAuth;
};

/**
 * Creates a client token provider for use outside React components.
 * Uses getSession() which makes network requests.
 */
export const createClientTokenProvider = (): TokenProvider => ({
  getAccessToken: async () => {
    const session = await getCachedSession();
    return session?.user?.auth?.accessToken ?? null;
  },
  getRefreshToken: async () => {
    const session = await getCachedSession();
    return session?.user?.auth?.refreshToken ?? null;
  },
  onTokenRefreshed: async () => {
    // Clear session cache to force fresh fetch
    sessionCache = null;
    // Force session refresh
    await getSession();
  },
});

/**
 * Hook-based provider for React components.
 * More efficient as it uses React context from SessionProvider.
 */
export const useClientTokenProvider = (): TokenProvider => {
  const { data: session, update } = useSession();
  const typedSession = session as SessionWithAuth;

  return useMemo<TokenProvider>(
    () => ({
      getAccessToken: async () => typedSession?.user?.auth?.accessToken ?? null,
      getRefreshToken: async () =>
        typedSession?.user?.auth?.refreshToken ?? null,
      onTokenRefreshed: async (tokens: AuthTokens) => {
        await update({ auth: tokens });
      },
    }),
    [typedSession, update],
  );
};
