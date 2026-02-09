import type { DefaultSession, User as NextAuthUser } from 'next-auth';

export type AuthTokens = {
  accessToken?: string;
  refreshToken?: string;
  sessionUuid?: string;
  tokenType?: string;
  expiresIn?: number;
};

export type User = NextAuthUser & {
  auth?: AuthTokens;
  id: string;
  email?: string;
  phone?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  language?: string;
  kycLevelType?: string;
  blocked?: boolean;
  avatar?: string;
};

export type Session = DefaultSession & {
  user: User;
};

export type CredentialsInput = {
  email?: string;
  phone?: string;
  password?: string;
  otp?: string;
  authData?: string;
};
