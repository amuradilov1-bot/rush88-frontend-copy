import type { AuthTokens } from '@rush88/shared-types';
import { AUTH_ROUTES, getOriginFromHeaders } from '@rush88/utils';
import { refreshAccessToken } from '../queries';
import { isApiError } from '../errors';
import { fetchWrapper } from './fetchWrapper';
import { AuthFetchOptions } from './types';
import { HTTP_STATUS_CODES } from './httpStatusCodes';

/**
 * Simple auth fetch - injects access token into Authorization header.
 */
export const authFetch = async <T>(
  url: string,
  options: AuthFetchOptions = {},
): Promise<T> => {
  const { tokenProvider, isServer: _isServer, ...fetchOptions } = options;
  const accessToken = await tokenProvider?.getAccessToken?.();

  return fetchWrapper<T>(url, {
    ...fetchOptions,
    headers: {
      ...fetchOptions.headers,
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    },
  });
};

// Mutex keyed by refresh token to prevent concurrent refreshes
// while avoiding cross-user token leaks on the server
const refreshPromises = new Map<string, Promise<AuthTokens | null>>();

const refreshTokenWithLock = async (
  refreshToken: string,
): Promise<AuthTokens | null> => {
  const existing = refreshPromises.get(refreshToken);
  if (existing) return existing;

  try {
    const promise = refreshAccessToken(refreshToken);
    refreshPromises.set(refreshToken, promise);
    return await promise;
  } catch {
    return null;
  } finally {
    refreshPromises.delete(refreshToken);
  }
};

/**
 * Handle auth failure - logout and redirect to login.
 * Server-side: redirect() to logout route, which clears cookie, logs user out and redirects to login
 * Client-side: next-auth signOut() redirects and logs out user, clearing cookie
 */
const handleAuthFailure = async (isServer: boolean) => {
  if (isServer) {
    const [{ redirect }, { headers }] = await Promise.all([
      import('next/navigation'),
      import('next/headers'),
    ]);
    const origin = getOriginFromHeaders(await headers());
    redirect(`${origin}${AUTH_ROUTES.LOGOUT}`);
  } else {
    const { signOut } = await import('next-auth/react');
    await signOut({
      redirect: true,
      callbackUrl: `${window.location.origin}${AUTH_ROUTES.LOGIN}`,
    });
  }
};

/**
 * Auth fetch with 401 refresh + retry logic.
 *
 * Flow:
 * 1. Make request with access token
 * 2. On 401: attempt token refresh (with mutex to prevent concurrent refreshes)
 * 3. If refresh succeeds: retry request with new token
 * 4. If refresh fails: sign out and redirect to login
 */
export const authFetchWithRetry = async <T>(
  url: string,
  options: AuthFetchOptions = {},
): Promise<T | undefined> => {
  const { tokenProvider, isServer = false, ...fetchOptions } = options;

  try {
    return await authFetch<T>(url, options);
  } catch (error) {
    if (
      !isApiError(error) ||
      error.status !== HTTP_STATUS_CODES.UNAUTHORIZED ||
      !tokenProvider
    ) {
      throw error;
    }

    // 401 - attempt token refresh
    const refreshToken = await tokenProvider.getRefreshToken?.();
    if (!refreshToken) {
      handleAuthFailure(isServer);
      return;
    }

    const newTokens = await refreshTokenWithLock(refreshToken);
    if (!newTokens) {
      handleAuthFailure(isServer);
      return;
    }

    // Update session with new tokens
    await tokenProvider.onTokenRefreshed?.(newTokens);

    // Retry request with new token
    return authFetch<T>(url, {
      ...fetchOptions,
      tokenProvider: {
        ...tokenProvider,
        getAccessToken: async () => newTokens.accessToken ?? null,
      },
    });
  }
};
