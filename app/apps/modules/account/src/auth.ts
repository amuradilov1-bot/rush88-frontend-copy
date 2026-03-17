import NextAuth, { CredentialsSignin, NextAuthResult } from 'next-auth';
import { createAuthConfig } from '@casino/auth/server';
import { withMinDuration } from '@casino/utils';
import type { User } from '@casino/auth';
import {
  loginWithPassword,
  loginWithOtp,
  type AuthResponse,
  API_ERROR_CODES,
  OtpSendType,
  isApiError,
} from '@casino/api';

export class BackendAuthError extends CredentialsSignin {
  override code: string;

  constructor(message: string, code: string) {
    super(message);
    this.code = code;
  }
}

const mapAuthResponseToUser = (result: AuthResponse): User => ({
  id: result.user.id,
  email: result.user.email,
  phone: result.user.phone,
  auth: {
    accessToken: result.auth.access_token,
    refreshToken: result.auth.refresh_token,
    sessionUuid: result.auth.session_uuid,
    tokenType: result.auth.token_type,
    expiresIn: result.auth.expires_in,
  },
  name: result.user.name,
  firstName: result.user.first_name,
  lastName: result.user.last_name,
  language: result.user.language,
  kycLevelType: result.user.kyc_level_type,
  blocked: result.user.blocked,
  avatar: result.user.avatar,
});

const isValidPayload = (payload: string | undefined): payload is string =>
  Boolean(payload && payload !== 'undefined');

// MULTI-ZONE AUTH: This is the ONLY app that creates sessions.
// All other apps (rush88, etc.) use isAuthApp: false = read-only access.
const nextAuth = NextAuth(async () => {
  return await createAuthConfig({
    // MULTI-ZONE AUTH: isAuthApp=true enables CredentialsProvider.
    // This app handles login, register, password reset - all session creation.
    isAuthApp: true,
    // Handler validates credentials against backend API and returns user data.
    // User data is encoded into JWT and stored in shared session cookie.
    authorizeHandler: async ({ email, phone, password, otp, authData }) => {
      const identifier = email || phone || '';
      const identifierType = email ? OtpSendType.Mail : OtpSendType.Sms;

      try {
        // Pre-authenticated (register flow passes auth data directly)
        if (isValidPayload(authData)) {
          const parsed: AuthResponse = JSON.parse(authData);
          return mapAuthResponseToUser(parsed);
        }

        // OTP-based login
        if (isValidPayload(otp)) {
          const result = await withMinDuration(() =>
            loginWithOtp(identifier, otp, identifierType),
          );
          return mapAuthResponseToUser(result);
        }

        // Password-based login
        if (isValidPayload(password)) {
          const result = await withMinDuration(() =>
            loginWithPassword(identifier, password),
          );
          return mapAuthResponseToUser(result);
        }

        return null;
      } catch (error) {
        // TODO: Add logging service
        if (isApiError(error)) {
          throw new BackendAuthError(
            error.message,
            error.code || API_ERROR_CODES.UNKNOWN_ERROR,
          );
        }
        throw new CredentialsSignin();
      }
    },
  });
});

export const handlers = nextAuth.handlers;
export const auth: NextAuthResult['auth'] = nextAuth.auth;
export const signIn = nextAuth.signIn;
export const signOut = nextAuth.signOut;
