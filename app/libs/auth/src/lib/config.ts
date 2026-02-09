import type { NextAuthConfig } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { createCookieConfig } from './cookies';
import type { AuthTokens, CredentialsInput, User } from './types';
import { headers } from 'next/headers';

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
export async function createAuthConfig(
  options: AuthConfigOptions,
): Promise<NextAuthConfig> {
  const hostname = (await headers()).get('host') || 'localhost';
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
          async authorize(credentials) {
            if (!authorizeHandler) {
              throw new Error('authorizeHandler is required for auth app');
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
      signIn: '/login',
      error: '/login',
    },
    callbacks: {
      // MULTI-ZONE AUTH: JWT callback runs on login (auth app) AND session read (all apps).
      // Copies user data + tokens into JWT on login; token already contains data on subsequent reads.
      jwt({ token, user }) {
        if (user) {
          token.id = user.id;
          token.email = user.email;
          token.phone = (user as User).phone;
          token.auth = (user as User).auth;
          token.name = (user as User).name;
          token.firstName = (user as User).firstName;
          token.lastName = (user as User).lastName;
          token.language = (user as User).language;
          token.kycLevelType = (user as User).kycLevelType;
          token.blocked = (user as User).blocked;
          token.avatar = (user as User).avatar;
        }
        return token;
      },
      // MULTI-ZONE AUTH: Session callback runs on every auth() call.
      // Extracts user data + tokens from JWT into session object for app consumption.
      session({ session, token }) {
        if (token && session.user) {
          (session.user as { id: string }).id = token.id as string;
          (session.user as { email?: string | null }).email =
            (token.email as string | undefined) ?? null;
          (session.user as User).phone = token.phone as string | undefined;
          (session.user as User).auth = token.auth as AuthTokens | undefined;
          (session.user as User).name = token.name as string | undefined;
          (session.user as User).firstName = token.firstName as
            | string
            | undefined;
          (session.user as User).lastName = token.lastName as
            | string
            | undefined;
          (session.user as User).language = token.language as
            | string
            | undefined;
          (session.user as User).kycLevelType = token.kycLevelType as
            | string
            | undefined;
          (session.user as User).blocked = token.blocked as boolean | undefined;
          (session.user as User).avatar = token.avatar as string | undefined;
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
}
