import NextAuth, { type NextAuthResult } from 'next-auth';
import { createAuthConfig } from '@rush88/auth/server';

// MULTI-ZONE AUTH: Consumer app - read-only session access.
// Only exports `auth` (not handlers/signIn/signOut) because this app
// never creates or destroys sessions. All auth actions redirect to account app.
const nextAuth = NextAuth(async () => {
  return await createAuthConfig({
    // MULTI-ZONE AUTH: isAuthApp=false = no CredentialsProvider, no authorizeHandler.
    // This app reads the shared session cookie but cannot modify it.
    // Without this: App could accidentally create conflicting sessions.
    isAuthApp: false,
  });
});

export const auth: NextAuthResult['auth'] = nextAuth.auth;
