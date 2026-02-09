# ADR-002: Multi-Zone Authentication Architecture

**Status:** Accepted
**Date:** 2026-02-02
**Deciders:** Development Team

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
              ┌─────────────────────┐
              │   @rush88/auth      │
              │   (shared library)  │
              │                     │
              │  - createAuthConfig │
              │  - cookie config    │
              │  - domain helper    │
              │  - types            │
              └─────────────────────┘
```

### Components

#### 1. Shared Library (`@rush88/auth`)

Centralized auth configuration via tsconfig path mapping:

```json
{
  "@rush88/auth": ["libs/auth/src/index.ts"]
}
```

Structure:

```
libs/auth/src/
├── index.ts          # Public exports
├── lib/
│   ├── config.ts     # createAuthConfig() factory
│   ├── cookies.ts    # createCookieConfig() cross-domain setup
│   ├── domain.ts     # getDomainWithoutSubdomain() helper
│   └── types.ts      # User, Session, CredentialsInput
```

#### 2. Dual-Mode Configuration

The `createAuthConfig()` factory supports two modes:

```typescript
// Auth app (account) - handles login
createAuthConfig({
  isAuthApp: true,
  authorizeHandler: async ({ email, phone, password, otp }) => {
    // Validate credentials, return User or null
  },
});

// Consumer app (rush88) - read-only session access
createAuthConfig({
  isAuthApp: false,
});
```

Key difference: Auth app includes `CredentialsProvider`, consumer apps have no providers.

#### 3. Cookie Strategy

Cross-domain cookie sharing via root domain extraction:

```typescript
// domain.ts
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
      secure: !localhost,  // HTTPS in prod
      domain: rootDomain   // Cross-subdomain sharing
    }
  }
}
```

| Environment | Cookie Domain | Secure  | Prefix      |
| ----------- | ------------- | ------- | ----------- |
| Development | `undefined`   | `false` | none        |
| Production  | `.rush88.com` | `true`  | `__Secure-` |

#### 4. Account Module Setup

API route handler:

```typescript
// apps/modules/account/src/app/api/auth/[...nextauth]/route.ts
import { handlers } from "../../../../auth";
export const { GET, POST } = handlers;
```

Auth configuration with credential validation:

```typescript
// apps/modules/account/src/auth.ts
export const { handlers, auth, signIn, signOut } = NextAuth(async () => {
  return await createAuthConfig({
    isAuthApp: true,
    authorizeHandler: async ({ email, phone, password, otp }) => {
      // Mock: Replace with real backend API
      if (password === "demo1234" || otp === "123456") {
        return { id: "mock-user-1", email, phone };
      }
      return null;
    },
  });
});
```

#### 5. Rush88 App Setup

Read-only session configuration:

```typescript
// apps/rush88/src/auth.ts
export const { auth } = NextAuth(async () => {
  return await createAuthConfig({ isAuthApp: false });
});
```

#### 6. Traefik Routing (Development)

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
8. authorizeHandler validates credentials
   │
9. Returns User { id, email, phone } or null
   │
10. NextAuth creates JWT token via jwt callback
    │
11. Sets cookie: authjs.session-token (domain: .rush88.com)
    │
12. AuthForm redirects to NEXT_PUBLIC_RUSH88_APP_URL
    │
13. rush88 app reads session from shared cookie
```

### Session Reading

Server Component:

```typescript
import { auth } from "../../auth";

export default async function Page() {
  const session = await auth();
  // session?.user?.email, session?.user?.id, session?.user?.phone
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

| Measure            | Implementation                       |
| ------------------ | ------------------------------------ |
| XSS protection     | `httpOnly: true` on session cookie   |
| CSRF protection    | `sameSite: 'lax'` + csrfToken cookie |
| Transport security | `secure: true` in production         |
| Secret management  | Shared `AUTH_SECRET` env var         |
| Token strategy     | JWT (stateless, no DB required)      |

## Detailed File Structure

This section documents each file in the authentication system, explaining its purpose, architectural rationale, and relationships.

### Shared Library: `@rush88/auth`

Located at `libs/auth/src/`, this library is the single source of truth for authentication configuration.

#### `index.ts`

**Purpose:** Public API surface for the `@rush88/auth` package.

**Key exports:**

- `createAuthConfig` - Factory function for NextAuth configuration
- `createCookieConfig` - Cross-subdomain cookie setup
- `getDomainWithoutSubdomain` - Root domain extraction utility

---

#### `lib/config.ts`

**Purpose:** Factory creating dual-mode NextAuth configuration for auth apps vs consumer apps.

**Why it exists:** Centralizes the critical distinction between apps that can create sessions (auth apps) and apps that only read them (consumer apps). Without this, each app would duplicate configuration logic and risk drift.

**Key exports:**

- `createAuthConfig({ isAuthApp, authorizeHandler? })` - Returns complete NextAuth config object

**How it works:**

- When `isAuthApp: true`: Includes `CredentialsProvider` with the provided `authorizeHandler`
- When `isAuthApp: false`: Returns config with empty `providers: []` (read-only mode)
- Both modes share identical JWT callbacks and cookie configuration

---

#### `lib/cookies.ts`

**Purpose:** Creates cross-subdomain cookie configuration with security flags.

**Why it exists:** Cookie sharing between subdomains requires precise configuration. This file ensures all apps use identical cookie settings, preventing "session not found" bugs from mismatched cookie names or domains.

**Key exports:**

- `createCookieConfig(hostname)` - Returns NextAuth cookies configuration object

**Security flags configured:**

- `httpOnly: true` - Prevents XSS attacks from reading session cookie via JavaScript
- `sameSite: 'lax'` - CSRF protection while allowing top-level navigation
- `secure: true` (production) - Requires HTTPS transport
- `__Secure-` prefix (production) - Browser enforces secure attribute

---

#### `lib/domain.ts`

**Purpose:** Extracts root domain from hostname for cookie sharing.

**Why it exists:** Cookies set on `.rush88.com` are readable by `account.rush88.com`, `www.rush88.com`, and `rush88.com`.

**Key exports:**

- `getDomainWithoutSubdomain(hostname)` - Returns root domain or `undefined` for localhost

**Examples:**

```typescript
getDomainWithoutSubdomain("account.rush88.com"); // → '.rush88.com'
getDomainWithoutSubdomain("www.rush88.com"); // → '.rush88.com'
getDomainWithoutSubdomain("localhost:3000"); // → undefined
getDomainWithoutSubdomain("192.168.1.1"); // → undefined
```

---

### Account App: `apps/modules/account/src/`

The account module is the **auth app** - it handles login, registration, and session creation.

#### `auth.ts`

**Purpose:** Instantiates NextAuth with `isAuthApp: true`, enabling credential validation and session creation.

**Why it exists:** This is the single point where sessions can be created. Separating this from consumer apps prevents accidental exposure of login endpoints.

**Key exports:**

- `handlers` - GET/POST handlers for `/api/auth/*` routes
- `auth` - Server-side session retrieval function
- `signIn` - Programmatic sign-in trigger
- `signOut` - Programmatic sign-out trigger

**Configuration:**

```typescript
createAuthConfig({
  isAuthApp: true,
  authorizeHandler: async (credentials) => {
    // Validate via backend API or mock
    // Return User object or null
  },
});
```

**Dependencies:** `@rush88/auth`, `next-auth`, `next/headers`

---

#### `app/api/auth/[...nextauth]/route.ts`

**Purpose:** Next.js API route that exposes NextAuth HTTP endpoints.

**Why it exists:** NextAuth requires an API route to handle OAuth flows, CSRF tokens, and session management. The `[...nextauth]` catch-all pattern handles all auth-related paths (`/api/auth/signin`, `/api/auth/callback/*`, etc.).

**Key exports:**

- `GET` - Handles session retrieval, CSRF token, providers list
- `POST` - Handles credential submission, sign-out

**Implementation:**

```typescript
import { handlers } from "../../../../auth";
export const { GET, POST } = handlers;
```

**Dependencies:** `../../auth` (the app's auth.ts file)

---

### Rush88 App: `apps/rush88/src/`

The rush88 app is a **consumer app** - it reads sessions but cannot create them.

#### `auth.ts`

**Purpose:** Instantiates NextAuth with `isAuthApp: false` for read-only session access.

**Why it exists:** Consumer apps need to read the shared session cookie but must not expose login endpoints. This configuration explicitly disables credential providers.

**Key exports:**

- `auth` - Server-side session retrieval function (only export needed)

**What's NOT exported:** `handlers`, `signIn`, `signOut` - these would be non-functional anyway with no providers configured.

**Configuration:**

```typescript
createAuthConfig({
  isAuthApp: false,
  // No authorizeHandler - not used in read-only mode
});
```

**Dependencies:** `@rush88/auth`, `next-auth`, `next/headers`

---

### File Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          @rush88/auth (libs/auth/src/)                  │
├─────────────────────────────────────────────────────────────────────────┤
│  index.ts ──exports──► createAuthConfig, createCookieConfig, types      │
│      │                                                                  │
│      └── lib/                                                           │
│           ├── config.ts ───uses───► cookies.ts, types.ts                │
│           ├── cookies.ts ──uses───► domain.ts                           │
│           ├── domain.ts                                                 │
│           └── types.ts                                                  │
└─────────────────────────────────────────────────────────────────────────┘
                    │                                    │
                    │ imports                            │ imports
                    ▼                                    ▼
┌────────────────────────────┐          ┌────────────────────────────────┐
│  account/src/auth.ts       │          │  rush88/src/auth.ts            │
│  isAuthApp: true           │          │  isAuthApp: false              │
│  exports: handlers, auth,  │          │  exports: auth                 │
│           signIn, signOut  │          │                                │
└────────────────────────────┘          └────────────────────────────────┘
            │
            │ imports handlers
            ▼
┌────────────────────────────┐
│  account/src/app/api/      │
│  auth/[...nextauth]/       │
│  route.ts                  │
│  exports: GET, POST        │
└────────────────────────────┘
```

## Implementation Checklist

Adding authentication to a new consumer app requires:

1. Create `src/auth.ts` with `isAuthApp: false`
2. Add `SessionProvider` to root layout
3. Add `/api/auth/:path*` rewrites in docker-compose.yaml
4. Set `AUTH_SECRET` env var (same as other apps)
5. Import `auth` function for server-side session reading
6. Use `useSession` hook for client-side session access
