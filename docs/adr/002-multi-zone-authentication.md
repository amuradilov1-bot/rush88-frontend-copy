# ADR-002: Multi-Zone Authentication Architecture

**Status:** Accepted
**Date:** 2026-02-02
**Deciders:** Development Team

## Implementation Checklist

Adding authentication to a new consumer app requires:

1. Create `src/auth.ts` — import `createAuthConfig` from `@rush88/auth/server`, use `isAuthApp: false`
2. Export `auth` with explicit typing: `export const auth: NextAuthResult['auth'] = nextAuth.auth`
3. Add `SessionProvider` to root layout — fetch session with `await auth()` and pass as `session` prop to avoid a client round-trip
4. Add `/api/auth/:path*` rewrites in docker-compose.yaml
5. Set `AUTH_SECRET` env var (same as other apps)
6. Import `auth` function for server-side session reading
7. Use `useSession` hook for client-side session access

## Context

Rush88 is a multi-zone Next.js application consisting of:

- **rush88** (port 3000) - Main consumer application
- **account** (port 3001) - Authentication module (login/register)

We needed a shared authentication system where:

1. Users log in via the account module
2. Session is accessible across all apps
3. Apps can be deployed independently
4. Security best practices are maintained

### Constraints

- Single sign-on across multiple Next.js apps
- Stateless authentication (no session database)
- Support for email/phone + password/OTP login methods
- Secure cookie handling across subdomains

## Decision

Implement **NextAuth.js v5** with **JWT strategy** and **shared cookies** via a centralized `@rush88/auth` library.

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        Browser                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Traefik (port 80)                            │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Priority 90:  /api/auth/*  → account:3001                  │ │
│  │ Priority 50:  /login/*     → account:3001                  │ │
│  │ Priority 50:  /register/*  → account:3001                  │ │
│  │ Priority 1:   /*           → rush88:3000                   │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
           │                                    │
           ▼                                    ▼
┌─────────────────────┐              ┌─────────────────────┐
│   rush88 (3000)     │              │   account (3001)    │
│                     │              │                     │
│  isAuthApp: false   │              │  isAuthApp: true    │
│  (read-only)        │              │  (login handler)    │
│                     │              │                     │
│  - Reads session    │◄── cookie ──►│  - Creates session  │
│  - Protected routes │   sharing    │  - /api/auth/*      │
│  - URL rewrites     │              │  - AuthForm         │
└─────────────────────┘              └─────────────────────┘
           │                                    │
           └────────────┬───────────────────────┘
                        ▼
              ┌──────────────────────────┐
              │   @rush88/auth           │
              │   (shared library)       │
              │                          │
              │  index.ts (client):      │
              │  - createCookieConfig    │
              │  - types (User, Session) │
              │                          │
              │  server.ts (server):     │
              │  - createAuthConfig      │
              └──────────────────────────┘
```

### Components

#### 1. Shared Library (`@rush88/auth`)

Centralized auth configuration via dual tsconfig path mappings:

```json
{
  "@rush88/auth": ["libs/auth/src/index.ts"],
  "@rush88/auth/server": ["libs/auth/src/server.ts"]
}
```

The library exposes two entry points to enforce the server/client boundary:

- **`@rush88/auth`** (client-safe) — `createCookieConfig`, types (`CredentialsInput`, `User`, `Session`)
- **`@rush88/auth/server`** (server-only) — `createAuthConfig`, `AuthConfigOptions`

Structure:

```
libs/auth/src/
├── index.ts          # Client entry: re-exports cookies, types
├── server.ts         # Server entry: re-exports createAuthConfig (imports 'server-only')
├── lib/
│   ├── config.ts     # createAuthConfig() factory + callbacks
│   ├── cookies.ts    # createCookieConfig() cross-domain setup
│   ├── next-auth.ts  # Module augmentation (User, Session, JWT)
│   └── types.ts      # CredentialsInput
```

> **Note:** `getDomainWithoutSubdomain()` lives in `@rush88/utils`, not in this library.

#### 2. Type Augmentation (`next-auth.ts`)

NextAuth's default `User` and `JWT` types are extended via module augmentation to carry domain-specific fields through the token lifecycle:

Both entry points (`index.ts` and `server.ts`) import this file as a side-effect (`import './lib/next-auth'`) so the augmented types are available wherever the library is used.

````

#### 3. Dual-Mode Configuration

The `createAuthConfig()` factory supports two modes:

```typescript
// Auth app (account) - handles login
createAuthConfig({
  isAuthApp: true,
  authorizeHandler: async ({ email, phone, password, otp, authData }) => {
    // Validate credentials against backend API, return User or null
  },
});

// Consumer app (rush88) - read-only session access
createAuthConfig({
  isAuthApp: false,
});
````

Key difference: Auth app includes `CredentialsProvider`, consumer apps have no providers.

##### Credentials fields

```typescript
type CredentialsInput = {
  email?: string;
  phone?: string;
  password?: string;
  otp?: string;
  authData?: string; // Pre-authenticated JSON (registration flow)
};
```

##### Config options

| Option             | Value                                  | Why                                                        |
| ------------------ | -------------------------------------- | ---------------------------------------------------------- |
| `trustHost`        | `true`                                 | Required behind Traefik proxy — prevents CSRF rejection    |
| `session.strategy` | `'jwt'`                                | Stateless sessions, no shared DB needed                    |
| `session.maxAge`   | `86400` (1 day)                        | JWT expiry; access tokens are refreshed proactively within |
| `pages.signIn`     | `AUTH_ROUTES.LOGIN` (`/account/login`) | Custom login page instead of NextAuth default              |
| `pages.error`      | `AUTH_ROUTES.LOGIN`                    | Auth errors redirect to login                              |

##### Callbacks

**JWT callback** — runs on sign-in (auth app) and every session read (all apps):

**Session callback** — maps JWT fields to `session.user` on every `auth()` call:

**Redirect callback** — enforces same-origin redirects (keeps users on their casino domain):

#### 4. Cookie Strategy

Cross-domain cookie sharing via root domain extraction:

```typescript
// getDomainWithoutSubdomain is imported from @rush88/utils
import { getDomainWithoutSubdomain } from '@rush88/utils';

getDomainWithoutSubdomain('account.rush88.com') // → '.rush88.com'
getDomainWithoutSubdomain('localhost:3000')     // → undefined

// cookies.ts
{
  sessionToken: {
    name: `${prefix}authjs.session-token`,
    options: {
      httpOnly: true,      // XSS protection
      sameSite: 'lax',     // CSRF protection
      path: '/',           // Site-wide
      secure: isSecure,    // HTTPS in prod
      domain: rootDomain   // Cross-subdomain sharing
    }
  }
}
```

| Environment | Cookie Domain | Secure  | Prefix      |
| ----------- | ------------- | ------- | ----------- |
| Development | `undefined`   | `false` | none        |
| Production  | `.rush88.com` | `true`  | `__Secure-` |

#### 5. Account Module Setup

API route handler:

```typescript
// apps/modules/account/src/app/api/auth/[...nextauth]/route.ts
import { handlers } from "@/auth";
export const { GET, POST } = handlers;
```

#### 6. Rush88 App Setup

Read-only session configuration:

```typescript
// apps/rush88/src/auth.ts
import NextAuth, { type NextAuthResult } from "next-auth";
import { createAuthConfig } from "@rush88/auth/server";

const nextAuth = NextAuth(async () => {
  return await createAuthConfig({ isAuthApp: false });
});

export const auth: NextAuthResult["auth"] = nextAuth.auth;
```

Note the explicit `NextAuthResult['auth']` typing — this is required because NextAuth's return type inference doesn't carry through the async config factory.

Root layout — pre-fetch session server-side and pass to `SessionProvider` to avoid a redundant client request:

```typescript
// apps/rush88/src/app/layout.tsx
import { auth } from "@/auth";
import { BaseRootLayout } from "@rush88/layouts";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  return (
    <html lang="en">
      <body>
        <BaseRootLayout session={session}>{children}</BaseRootLayout>
      </body>
    </html>
  );
}
```

#### 7. Traefik Routing (Development)

```yaml
# docker-compose.yaml - account service labels
- "traefik.http.routers.auth-api.rule=PathPrefix(`/api/auth`)"
- "traefik.http.routers.auth-api.priority=90"
- "traefik.http.routers.auth-api.service=account"
```

### Authentication Flow

```
1. User visits /login on rush88.com
   │
2. Traefik routes to account:3001/login
   │
3. AuthForm renders login UI
   │
4. User submits credentials (email + password OR phone + OTP)
   │
5. AuthForm calls signIn('credentials', { ... })
   │
6. NextAuth POST /api/auth/callback/credentials
   │
7. CredentialsProvider.authorize() invokes authorizeHandler
   │
8. authorizeHandler resolves via one of three paths:
   ├─ a) authData present → parse pre-authenticated AuthResponse (registration)
   ├─ b) otp present      → loginWithOtp(identifier, otp, identifierType)
   └─ c) password present → loginWithPassword(identifier, password)
   │
9. mapAuthResponseToUser() normalizes backend response → User
   │
10. JWT callback stores user data + computes accessTokenExpires
    │
11. Sets cookie: authjs.session-token (domain: .rush88.com)
    │
12. AuthForm redirects to window.location.origin
    │
13. rush88 app reads session from shared cookie
    │
14. On subsequent reads: JWT callback checks accessTokenExpires,
    proactively calls refreshAccessToken() if expired
```

### Registration Flow

Registration creates a session differently from login — the backend returns auth tokens during registration, before `signIn()` is called:

```
1. User fills registration form (email/phone, password, name, etc.)
   │
2. Client calls register API → backend returns AuthResponse
   │
3. AuthResponse stored in sessionStorage (survives page navigation)
   │
4. Client calls sendCode(identifier) → backend sends OTP
   │
5. User enters verification code
   │
6. Client calls verifyCode(identifier, code) → backend confirms
   │
7. Client calls signIn('credentials', { authData: JSON.stringify(authResponse) })
   │
8. authorizeHandler receives authData, parses it, maps to User
   │
9. Normal JWT/cookie flow continues from step 10 above
```

The `authData` field in `CredentialsInput` enables this: instead of re-authenticating, the pre-authenticated `AuthResponse` is passed directly through NextAuth's credentials flow to establish the session cookie.

### Session Reading

Server Component:

```typescript
import { auth } from "@/auth";

export default async function Page() {
  const session = await auth();
  // session?.user?.email, session?.user?.id, session?.user?.phone
  // session?.user?.firstName, session?.user?.auth?.accessToken, etc.
}
```

Client Component:

```typescript
"use client";
import { useSession } from "next-auth/react";

export function UserInfo() {
  const { data: session, status } = useSession();
  // status: 'loading' | 'authenticated' | 'unauthenticated'
}
```

### Environment Variables

```bash
# BOTH apps - must be identical
AUTH_SECRET=<openssl rand -base64 32>

```

## Security Measures

| Measure            | Implementation                                            |
| ------------------ | --------------------------------------------------------- |
| XSS protection     | `httpOnly: true` on session cookie                        |
| CSRF protection    | `sameSite: 'lax'` + csrfToken cookie                      |
| Transport security | `secure: true` in production                              |
| Secret management  | Shared `AUTH_SECRET` env var                              |
| Token strategy     | JWT (stateless, no DB required)                           |
| Proxy trust        | `trustHost: true` — required behind Traefik reverse proxy |

## Detailed File Structure

This section documents each file in the authentication system, explaining its purpose, architectural rationale, and relationships.

### Shared Library: `@rush88/auth`

Located at `libs/auth/src/`, this library is the single source of truth for authentication configuration.

#### `index.ts` (client entry point)

**Purpose:** Client-safe API surface for `@rush88/auth`. Imports `next-auth.ts` as a side-effect to activate type augmentation.

**Key exports:**

- `createCookieConfig` - Cross-subdomain cookie setup
- `CredentialsInput` (type) - Credential fields type
- `User`, `Session` (types) - Re-exported from `next-auth`

---

#### `server.ts` (server entry point)

**Purpose:** Server-only API surface for `@rush88/auth/server`. Guarded by `import 'server-only'` to prevent client-side bundling of auth config logic.

**Key exports:**

- `createAuthConfig` - Factory function for NextAuth configuration
- `AuthConfigOptions` (type) - Config options type

---

#### `lib/config.ts`

**Purpose:** Factory creating dual-mode NextAuth configuration for auth apps vs consumer apps.

**Why it exists:** Centralizes the critical distinction between apps that can create sessions (auth apps) and apps that only read them (consumer apps). Without this, each app would duplicate configuration logic and risk drift.

**Key exports:**

- `createAuthConfig({ isAuthApp, authorizeHandler? })` - Returns complete NextAuth config object

**How it works:**

- When `isAuthApp: true`: Includes `CredentialsProvider` with the provided `authorizeHandler`
- When `isAuthApp: false`: Returns config with empty `providers: []` (read-only mode)
- Both modes share identical JWT/session/redirect callbacks and cookie configuration
- Configures proactive JWT token refresh via `refreshAccessToken` from `@rush88/api`

---

#### `lib/cookies.ts`

**Purpose:** Creates cross-subdomain cookie configuration with security flags.

**Why it exists:** Cookie sharing between subdomains requires precise configuration. This file ensures all apps use identical cookie settings, preventing "session not found" bugs from mismatched cookie names or domains.

**Key exports:**

- `createCookieConfig(hostname)` - Returns NextAuth cookies configuration object

**Key dependency:** Imports `getDomainWithoutSubdomain` from `@rush88/utils` (not from this library).

**Security flags configured:**

- `httpOnly: true` - Prevents XSS attacks from reading session cookie via JavaScript
- `sameSite: 'lax'` - CSRF protection while allowing top-level navigation
- `secure: true` (production) - Requires HTTPS transport
- `__Secure-` prefix (production) - Browser enforces secure attribute

---

#### `lib/next-auth.ts`

**Purpose:** Module augmentation for NextAuth's `User`, `Session`, and `JWT` types.

**Why it exists:** NextAuth's default types only include `id`, `name`, `email`, `image`. Our domain requires additional fields (`phone`, `auth` tokens, `firstName`, `kycLevelType`, etc.) that flow through the JWT → session pipeline. Without augmentation, TypeScript rejects these fields.

**Augmented fields:** `auth` (AuthTokens), `phone`, `firstName`, `lastName`, `language`, `kycLevelType`, `blocked`, `avatar`, `error` (JWT only).

---

#### `lib/types.ts`

**Purpose:** Shared credential input type used by `CredentialsProvider` and `authorizeHandler`.

**Key exports:**

- `CredentialsInput` - `{ email?, phone?, password?, otp?, authData? }`

---

### Account App: `apps/modules/account/src/`

The account module is the **auth app** - it handles login, registration, and session creation.

#### `auth.ts`

**Purpose:** Instantiates NextAuth with `isAuthApp: true`, enabling credential validation and session creation.

**Why it exists:** This is the single point where sessions can be created. Separating this from consumer apps prevents accidental exposure of login endpoints.

**Key exports:**

- `handlers` - GET/POST handlers for `/api/auth/*` routes
- `auth: NextAuthResult['auth']` - Server-side session retrieval function (explicitly typed)
- `signIn` - Programmatic sign-in trigger
- `signOut` - Programmatic sign-out trigger

**Key patterns:**

- `BackendAuthError extends CredentialsSignin` — wraps API errors with error codes for the client
- `mapAuthResponseToUser()` — normalizes backend `AuthResponse` (snake_case) to NextAuth `User` (camelCase)
- Three auth paths: password, OTP, pre-authenticated `authData`

**Dependencies:** `@rush88/auth/server`, `@rush88/auth`, `@rush88/api`, `next-auth`

---

#### `app/api/auth/[...nextauth]/route.ts`

**Purpose:** Next.js API route that exposes NextAuth HTTP endpoints.

**Why it exists:** NextAuth requires an API route to handle OAuth flows, CSRF tokens, and session management. The `[...nextauth]` catch-all pattern handles all auth-related paths (`/api/auth/signin`, `/api/auth/callback/*`, etc.).

**Key exports:**

- `GET` - Handles session retrieval, CSRF token, providers list
- `POST` - Handles credential submission, sign-out

**Implementation:**

```typescript
import { handlers } from "@/auth";
export const { GET, POST } = handlers;
```

---

### Rush88 App: `apps/rush88/src/`

The rush88 app is a **consumer app** - it reads sessions but cannot create them.

#### `auth.ts`

**Purpose:** Instantiates NextAuth with `isAuthApp: false` for read-only session access.

**Why it exists:** Consumer apps need to read the shared session cookie but must not expose login endpoints. This configuration explicitly disables credential providers.

**Key exports:**

- `auth: NextAuthResult['auth']` - Server-side session retrieval function (only export needed, explicitly typed)

**What's NOT exported:** `handlers`, `signIn`, `signOut` - these would be non-functional anyway with no providers configured.

**Dependencies:** `@rush88/auth/server`, `next-auth`

---

### File Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          @rush88/auth (libs/auth/src/)                  │
├─────────────────────────────────────────────────────────────────────────┤
│  index.ts ──exports──► createCookieConfig, types (User, Session)       │
│  server.ts ─exports──► createAuthConfig, AuthConfigOptions             │
│      │                                                                  │
│      └── lib/                                                           │
│           ├── config.ts ───uses───► cookies.ts, types.ts, @rush88/api  │
│           ├── cookies.ts ──uses───► @rush88/utils (getDomain...)       │
│           ├── next-auth.ts ─uses──► @rush88/shared-types (AuthTokens)  │
│           └── types.ts                                                  │
└─────────────────────────────────────────────────────────────────────────┘
          │ @rush88/auth/server                │ @rush88/auth
          ▼                                    ▼
┌────────────────────────────┐          ┌────────────────────────────────┐
│  account/src/auth.ts       │          │  rush88/src/auth.ts            │
│  isAuthApp: true           │          │  isAuthApp: false              │
│  exports: handlers, auth,  │          │  exports: auth                 │
│           signIn, signOut  │          │                                │
└────────────────────────────┘          └────────────────────────────────┘
            │
            │ imports handlers via @/auth
            ▼
┌────────────────────────────┐
│  account/src/app/api/      │
│  auth/[...nextauth]/       │
│  route.ts                  │
│  exports: GET, POST        │
└────────────────────────────┘
```
