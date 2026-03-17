import 'server-only';
import type { NextAuthConfig, User } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { createCookieConfig } from './cookies';
import {
  API_ERROR_CODES,
  AuthenticationError,
  refreshAccessToken,
} from '@casino/api';
import type { CredentialsInput } from './types';
import { headers } from 'next/headers';
import {
  getOriginFromHeaders,
  getHostFromHeaders,
  AUTH_ROUTES,
  getExpiresAt,
} from '@casino/utils';

export type AuthConfigOptions = {
  isAuthApp: boolean;
  authorizeHandler?: (credentials: CredentialsInput) => Promise<User | null>;
};

const DAY_1 = 24 * 60 * 60;

/**
 * Create NextAuth configuration for multi-zone authentication.
 *
 * MULTI-ZONE AUTH: Dual-mode config allows same lib to work in both apps.
 * - Auth app (account): isAuthApp=true, provides CredentialsProvider + authorizeHandler
 * - Consumer apps (rush88): isAuthApp=false, no providers = read-only session via shared cookie
 *
 * Without this pattern: Each app would need its own NextAuth config, risking
 * inconsistent cookie settings that break cross-app session sharing.
 */
export const createAuthConfig = async (
  options: AuthConfigOptions,
): Promise<NextAuthConfig> => {
  const reqHeaders = await headers();
  const hostname = getHostFromHeaders(reqHeaders);
  const origin = getOriginFromHeaders(reqHeaders);
  const { isAuthApp, authorizeHandler } = options;

  // MULTI-ZONE AUTH: Only auth app gets CredentialsProvider.
  // Without this: Consumer apps would create their own JWTs on /api/auth/* routes,
  // overwriting the shared session cookie. All auth must flow through account app.
  const providers = isAuthApp
    ? [
        CredentialsProvider({
          name: 'credentials',
          credentials: {
            email: { label: 'Email', type: 'email' },
            phone: { label: 'Phone', type: 'tel' },
            password: { label: 'Password', type: 'password' },
            otp: { label: 'OTP', type: 'text' },
            authData: { label: 'AuthData', type: 'text' },
          },
          authorize: async credentials => {
            if (!authorizeHandler) {
              throw new AuthenticationError(
                'authorizeHandler is required for auth app',
              );
            }

            const user = await authorizeHandler({
              email: credentials.email,
              phone: credentials.phone,
              password: credentials.password,
              otp: credentials.otp,
              authData: credentials.authData,
            } as CredentialsInput);

            return user;
          },
        }),
      ]
    : [];

  return {
    providers,
    cookies: createCookieConfig(hostname),
    pages: {
      signIn: AUTH_ROUTES.LOGIN,
      error: AUTH_ROUTES.LOGIN,
    },
    callbacks: {
      /**
       * This function is called whenever next-auth needs to redirect.
       * Ensures all redirects stay within the same origin for security, while allowing relative paths.
       * For example, user will be redirected to https://rush88.com/login instead of /login
       * which will allow us to keep users on the same casino (domain) that they used.
       */
      redirect: async ({ url }) => {
        if (url.startsWith('/')) return `${origin}${url}`;
        try {
          if (new URL(url).origin === origin) return url;
        } catch {
          return origin;
        }
        return origin;
      },
      // MULTI-ZONE AUTH: JWT callback runs on login (auth app) AND session read (all apps).
      // Copies user data + tokens into JWT on login; token already contains data on subsequent reads.
      // Also handles proactive token refresh when access token expires.
      jwt: async ({ token, user, trigger, session }) => {
        /**
         * Whenever we update the session (e.g. after refreshing tokens or calling update() from useSession),
         * we get a trigger 'update' with the latest session data.
         * We need to update the server-side token with the new session data to keep them in sync.
         */
        if (trigger === 'update' && session?.auth) {
          token.auth = session.auth;
          return token;
        }

        // Initial sign in - store user data and compute accessTokenExpires
        if (user) {
          token.id = user.id;
          token.email = user.email;
          token.phone = user.phone;
          token.auth = {
            ...user.auth,
            accessTokenExpires: getExpiresAt(user.auth?.expiresIn ?? 3600),
          };
          token.name = user.name;
          token.firstName = user.firstName;
          token.lastName = user.lastName;
          token.language = user.language;
          token.kycLevelType = user.kycLevelType;
          token.blocked = user.blocked;
          token.avatar = user.avatar;
          return token;
        }

        const auth = token.auth;
        const currentTimestamp = Date.now();
        const accessTokenExpiresAt = auth?.accessTokenExpires ?? 0;
        const isAccessTokenValid = currentTimestamp < accessTokenExpiresAt;

        if (isAccessTokenValid) {
          return token;
        }

        const refreshToken = auth?.refreshToken;
        if (!refreshToken) {
          return { ...token, error: API_ERROR_CODES.REFRESH_ACCESS_TOKEN };
        }

        let newTokens = null;
        try {
          newTokens = await refreshAccessToken(refreshToken);
        } catch {
          newTokens = null;
        }

        if (!newTokens) {
          return { ...token, error: API_ERROR_CODES.REFRESH_ACCESS_TOKEN };
        }

        return {
          ...token,
          auth: newTokens,
          error: undefined,
        };
      },
      // MULTI-ZONE AUTH: Session callback runs on every auth() call.
      // Extracts user data + tokens from JWT into session object for app consumption.
      session: ({ session, token }) => {
        if (token && session.user) {
          session.user.id = token.id as string;
          session.user.email = token.email ?? '';
          session.user.phone = token.phone;
          session.user.auth = token.auth;
          session.user.name = token.name;
          session.user.firstName = token.firstName;
          session.user.lastName = token.lastName;
          session.user.language = token.language;
          session.user.kycLevelType = token.kycLevelType;
          session.user.blocked = token.blocked;
          session.user.avatar = token.avatar;
        }
        return session;
      },
    },
    session: {
      // MULTI-ZONE AUTH: JWT strategy = stateless sessions, no shared DB needed.
      // Session data lives entirely in the cookie, readable by any app with the secret.
      strategy: 'jwt',
      maxAge: DAY_1,
    },
    // SECURITY: Required when behind Traefik proxy.
    // Proxy changes Host header; without trustHost, NextAuth rejects requests as CSRF.
    trustHost: true,
  };
};
