import type { AuthTokens } from '@casino/shared-types';

declare module '@auth/core/types' {
  interface User {
    auth?: AuthTokens;
    phone?: string;
    firstName?: string;
    lastName?: string;
    language?: string;
    kycLevelType?: string;
    blocked?: boolean;
    avatar?: string;
  }

  interface Session {
    user: User & { id: string };
  }
}

declare module 'next-auth' {
  interface User {
    auth?: AuthTokens;
    phone?: string;
    firstName?: string;
    lastName?: string;
    language?: string;
    kycLevelType?: string;
    blocked?: boolean;
    avatar?: string;
  }

  interface Session {
    user: User & { id: string };
  }
}

declare module '@auth/core/jwt' {
  interface JWT {
    id?: string;
    phone?: string;
    auth?: AuthTokens;
    firstName?: string;
    lastName?: string;
    language?: string;
    kycLevelType?: string;
    blocked?: boolean;
    avatar?: string;
    error?: string;
  }
}
