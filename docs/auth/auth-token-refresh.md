# Token Refresh System

## Why Token Refresh?

- **Security**: Short-lived access tokens limit exposure if compromised
- **UX**: Users stay logged in without forced re-authentication
- **Standard**: Follows OAuth2 refresh token pattern

## Architecture Overview

```
┌─────────────────┐     ┌─────────────────┐
│   libs/auth     │     │    libs/api     │
├─────────────────┤     ├─────────────────┤
│                 │     │ refreshAccess-  │
│ JWT callback    │────►│ Token()         │
│ (proactive)     │     │                 │
│                 │     │ authFetchWith-  │
│                 │     │ Retry (401)     │
│                 │     │                 │
│                 │     │ Token Providers │
│                 │     │ (server/client) │
└─────────────────┘     └─────────────────┘
```

**Key files:**

- `libs/api/src/lib/queries/auth/refreshToken.ts` - `refreshAccessToken()` helper
- `libs/auth/src/lib/config.ts` - JWT callback with proactive refresh
- `libs/api/src/lib/fetch/authFetch.ts` - 401 retry logic
- `libs/api/src/lib/tokenProvider/serverTokenProvider.ts` - Server token access
- `libs/api/src/lib/tokenProvider/clientTokenProvider.ts` - Client token access

---

## Two Refresh Strategies

### 1. Proactive Refresh (JWT Callback)

**When:** Every `auth()` call checks `accessTokenExpires`

**How:** JWT callback automatically calls `refreshAccessToken()` before token expires

**Why:** Prevents 401 errors, seamless UX

**Location:** `libs/auth/src/lib/config.ts`

### 2. Reactive Refresh (401 Retry)

**When:** API returns 401 Unauthorized

**How:** `authFetchWithRetry` catches 401, refreshes token, retries request

**Why:** Fallback for edge cases (race conditions)

**Location:** `libs/api/src/lib/fetch/authFetch.ts`

---

## Server vs Client

### Server-Side (RSC, Server Actions, Route Handlers)

| Aspect         | Details                                                             |
| -------------- | ------------------------------------------------------------------- |
| Token source   | `auth()` reads JWT cookie                                           |
| Provider       | `const { provider } = createServerTokenProvider({ auth })`          |
| Auth failure   | `redirect(\`${origin}${AUTH_ROUTES.LOGOUT}\`)`throws`NEXT_REDIRECT` |
| Session update | JWT callback updates cookie on next request                         |

**Usage:**

```tsx
// app/dashboard/page.tsx (Server Component)
import { auth } from "@/auth";
import { authFetchWithRetry, createServerTokenProvider } from "@rush88/api";

export default async function Dashboard() {
  const { provider } = createServerTokenProvider({ auth });
  const data = await authFetchWithRetry("/api/user/profile", {
    tokenProvider: provider,
    isServer: true,
  });
  return <div>{data.name}</div>;
}
```

### Client-Side (Client Components, Browser)

| Aspect         | Details                                                                       |
| -------------- | ----------------------------------------------------------------------------- |
| Token source   | `useSession()` or `getSession()`                                              |
| Provider       | `useClientTokenProvider()` (hook) or `createClientTokenProvider()`            |
| Auth failure   | `signOut({ callbackUrl: \`${window.location.origin}${AUTH_ROUTES.LOGIN}\` })` |
| Session update | `update()` or `getSession()` refreshes session                                |

**Usage with React Query:**

```tsx
"use client";
import { authFetchWithRetry, useClientTokenProvider } from "@rush88/api";
import { useQuery } from "@tanstack/react-query";

export function UserProfile() {
  const tokenProvider = useClientTokenProvider();

  const { data } = useQuery({
    queryKey: ["user", "profile"],
    queryFn: () =>
      authFetchWithRetry("/api/user/profile", {
        tokenProvider,
        isServer: false,
      }),
  });

  return <div>{data?.name}</div>;
}
```

**Usage outside React components:**

```ts
import { authFetchWithRetry, createClientTokenProvider } from "@rush88/api";

const tokenProvider = createClientTokenProvider();
const data = await authFetchWithRetry("/api/data", { tokenProvider });
```

---

## Flow Diagrams

### Request Flow

```
┌─────────┐    ┌──────────────────┐    ┌─────────────┐    ┌─────────┐
│ App     │───►│ authFetchWith-   │───►│ Token       │───►│ API     │
│         │    │ Retry            │    │ Provider    │    │ Server  │
└─────────┘    └──────────────────┘    └─────────────┘    └─────────┘
                      │                       │
                      │ 1. getAccessToken()   │
                      │◄──────────────────────│
                      │                       │
                      │ 2. Authorization:     │
                      │    Bearer {token}     │
                      │──────────────────────────────────────►│
                      │                                       │
                      │ 3. Response                           │
                      │◄──────────────────────────────────────│
```

### 401 Retry Flow

```
┌─────────┐    ┌──────────────────┐    ┌─────────────┐    ┌─────────┐
│ App     │───►│ authFetchWith-   │───►│ API Server  │───►│ 401     │
│         │    │ Retry            │    │             │    │         │
└─────────┘    └──────────────────┘    └─────────────┘    └─────────┘
                      │
                      │ 1. Catch 401
                      ▼
               ┌──────────────────┐
               │ refreshToken-    │
               │ WithLock()       │◄─── Mutex prevents concurrent refresh
               └──────────────────┘
                      │
                      │ 2. POST /auth/refresh
                      ▼
               ┌──────────────────┐
               │ New tokens?      │
               └──────────────────┘
                    │         │
              Yes ──┘         └── No
                    │              │
                    ▼              ▼
            ┌─────────────┐  ┌──────────────┐
            │ Retry       │  │ handleAuth-  │
            │ request     │  │ Failure()    │
            └─────────────┘  └──────────────┘
                                   │
                                   ▼
                            ┌──────────────┐
                            │ Server:      │
                            │ → /logout    │
                            │ Client:      │
                            │ → signOut()  │
                            └──────────────┘
```

### Proactive Refresh Flow (JWT Callback)

```
┌─────────┐    ┌─────────────┐    ┌──────────────────┐    ┌─────────────┐
│ App     │───►│ auth()      │───►│ JWT Callback     │───►│ Token       │
│         │    │             │    │                  │    │ expired?    │
└─────────┘    └─────────────┘    └──────────────────┘    └─────────────┘
                                          │                     │
                                    Yes ──┘                     └── No
                                          │                          │
                                          ▼                          │
                                   ┌──────────────┐                  │
                                   │ refreshAccess│                  │
                                   │ Token()      │                  │
                                   └──────────────┘                  │
                                          │                          │
                                          ▼                          │
                                   ┌──────────────┐                  │
                                   │ Update JWT   │                  │
                                   │ cookie       │                  │
                                   └──────────────┘                  │
                                          │                          │
                                          └──────────────────────────┘
                                                      │
                                                      ▼
                                              ┌──────────────┐
                                              │ Return       │
                                              │ session      │
                                              └──────────────┘
```

---

## Concurrency Handling

The mutex pattern prevents the "thundering herd" problem when multiple requests fail with 401 simultaneously.

```ts
// libs/api/src/lib/fetch/authFetch.ts

// Mutex keyed by refresh token to prevent concurrent refreshes
// while avoiding cross-user token leaks on the server
const refreshPromises = new Map<string, Promise<AuthTokens | null>>();

async function refreshTokenWithLock(refreshToken: string) {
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
}
```

**Why a Map instead of a single variable?** On the server, multiple users' requests can run concurrently in the same process. A single `refreshPromise` variable would let User A's request accidentally return User B's refreshed tokens. Keying by refresh token string ensures each user's refresh is isolated.

**Why this matters:** Without the mutex, 5 concurrent 401s would trigger 5 refresh requests, wasting resources and potentially causing race conditions.

---

## Known Limitations

1. **Multi-zone sync latency**
   - When tokens refresh in rush88, account app's in-memory cache may have stale tokens until next request triggers JWT callback

2. **Server-side cookie update timing**
   - After 401 refresh on server, new tokens are used for retry but NextAuth cookie isn't updated mid-request
   - JWT callback handles this on next request

3. **Per-process mutex**
   - In serverless/edge, concurrent requests across instances may still trigger multiple refreshes
   - Acceptable tradeoff for simplicity

4. **Client session cache TTL**
   - `createClientTokenProvider()` caches session for 5 seconds
   - Tradeoff between performance and freshness

5. **Hook vs function provider**
   - Components: use `useClientTokenProvider()` (React context, more efficient)
   - Standalone: use `createClientTokenProvider()` (calls `getSession()`)

---

## API Reference

### `refreshAccessToken(refreshToken: string): Promise<AuthTokens | null>`

Calls the backend refresh endpoint. Returns new tokens or `null` on failure.

**Location:** `libs/api/src/lib/queries/auth/refreshToken.ts`

---

### `authFetchWithRetry<T>(url: string, options?: AuthFetchOptions): Promise<T>`

Makes authenticated API request with automatic 401 retry.

**Options:**

- `tokenProvider: TokenProvider` - Source for access/refresh tokens
- `isServer?: boolean` - Required for proper redirect handling

**Location:** `libs/api/src/lib/fetch/authFetch.ts`

---

### `createServerTokenProvider(options): { provider: TokenProvider; resetCache: () => void }`

Creates token provider for server-side usage (RSC, Server Actions).

**Options:**

- `auth: () => Promise<Session | null>` - NextAuth `auth()` function

**Location:** `libs/api/src/lib/tokenProvider/serverTokenProvider.ts`

---

### `useClientTokenProvider(): TokenProvider`

React hook for client components. Uses `useSession()` context.

**Location:** `libs/api/src/lib/tokenProvider/clientTokenProvider.ts`

---

### `createClientTokenProvider(): TokenProvider`

Factory for client-side usage outside React components.

**Location:** `libs/api/src/lib/tokenProvider/clientTokenProvider.ts`

---

### `TokenProvider` Type

```ts
type TokenProvider = {
  getAccessToken: () => Promise<string | null>;
  getRefreshToken: () => Promise<string | null>;
  onTokenRefreshed?: (tokens: AuthTokens) => Promise<void>;
};
```

---

## Summary Table

| Requirement                  | Implementation                                              |
| ---------------------------- | ----------------------------------------------------------- |
| Proactive Refresh            | JWT callback in `config.ts`                                 |
| Reactive Refresh (401 retry) | `authFetchWithRetry` in `fetch/authFetch.ts`                |
| Mutex (concurrent refresh)   | `refreshPromises` Map keyed by refresh token                |
| Server Token Provider        | `createServerTokenProvider()`                               |
| Client Token Provider        | `useClientTokenProvider()` / `createClientTokenProvider()`  |
| Auth Failure → Logout        | `handleAuthFailure()` — server→logout route, client→signOut |
