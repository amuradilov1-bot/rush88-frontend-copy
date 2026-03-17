# Token Providers Explained (Simple Guide)

## The Question

> Why do we need `clientTokenProvider` and `serverTokenProvider`? Can't we just have one?

**Short answer:** No, because server and client access tokens through completely different doors.

---

## The Analogy: A Hotel Room Key

Imagine tokens are like hotel room keys stored in a safe.

### Server = Hotel Staff (Behind the Desk)

```
┌─────────────────────────────────────┐
│           HOTEL BACK OFFICE         │
│                                     │
│   Staff can open the safe directly  │
│   ┌───────┐                         │
│   │ SAFE  │ ◄── Direct access       │
│   │ 🔑    │                         │
│   └───────┘                         │
└─────────────────────────────────────┘
```

- The server (Next.js backend) runs where the cookies live
- It can read the JWT cookie **directly** from the HTTP request
- No phone call, no waiting - instant access
- Uses: `auth()` function

### Client = Hotel Guest (In the Lobby)

```
┌─────────────────────────────────────┐
│              HOTEL LOBBY            │
│                                     │
│   Guest must ask front desk         │
│                                     │
│   👤 ──── "Can I have my key?" ───► 🧑‍💼
│      ◄─── 🔑 ─────────────────────  │
│                                     │
│   (Network request to /api/auth)    │
└─────────────────────────────────────┘
```

- The browser **cannot** read HttpOnly cookies (security feature)
- Must make a network request to `/api/auth/session`
- Server reads the cookie and sends back the session data
- Uses: `getSession()` or `useSession()`

---

## Side-by-Side Comparison

| Aspect                | Server                                                     | Client                        |
| --------------------- | ---------------------------------------------------------- | ----------------------------- |
| **Where code runs**   | Next.js server                                             | User's browser                |
| **Can read cookies?** | Yes, directly                                              | No (HttpOnly blocked)         |
| **How to get token**  | `auth()` - instant                                         | `getSession()` - network call |
| **Speed**             | Fast (no network)                                          | Slower (HTTP request)         |
| **Provider**          | `createServerTokenProvider()` → `{ provider, resetCache }` | `useClientTokenProvider()`    |

---

## Why Can't We Unify Them?

### Attempt 1: Use `auth()` everywhere?

```ts
// This FAILS on client
const session = await auth(); // ❌ auth() doesn't exist in browser
```

`auth()` is a server-only function. It reads cookies from Node.js request headers. Browsers don't have this API.

### Attempt 2: Use `getSession()` everywhere?

```ts
// This WORKS but is SLOW on server
const session = await getSession(); // ❌ Makes unnecessary HTTP request
```

On server, this would:

1. Server makes HTTP request to itself
2. That request reads the cookie
3. Returns the session

Why make a network call when you already have the cookie?

### The Reality

```
Server code:  Cookie ──► auth() ──► Token     (direct)
Client code:  Browser ──► HTTP ──► Server ──► Cookie ──► Token (indirect)
```

They're fundamentally different paths. One provider can't serve both.

---

## Code Examples

### Server Component

```tsx
// app/dashboard/page.tsx (runs on server)
import { auth } from "@/auth";
import { authFetchWithRetry, createServerTokenProvider } from "@casino/api";

export default async function Dashboard() {
  // createServerTokenProvider returns { provider, resetCache }
  const { provider } = createServerTokenProvider({ auth });
  const data = await authFetchWithRetry("/api/user", {
    tokenProvider: provider,
    isServer: true,
  });

  return <div>{data.name}</div>;
}
```

**What happens:**

1. `createServerTokenProvider` is called with `auth` function, returning `{ provider, resetCache }`
2. When `authFetchWithRetry` needs a token, it calls `auth()`
3. `auth()` reads the cookie directly from the request
4. Token is injected into the API call

### Client Component

```tsx
"use client";
// components/Profile.tsx (runs in browser)
import { authFetchWithRetry, useClientTokenProvider } from "@casino/api";

export function Profile() {
  // useClientTokenProvider uses useSession() internally
  const tokenProvider = useClientTokenProvider();

  const fetchProfile = async () => {
    const data = await authFetchWithRetry("/api/user", {
      tokenProvider,
      isServer: false,
    });
  };

  return <button onClick={fetchProfile}>Load Profile</button>;
}
```

**What happens:**

1. `useClientTokenProvider` hooks into React's SessionProvider
2. SessionProvider already fetched session from `/api/auth/session`
3. When token needed, it reads from React state (no new request)
4. Token is injected into the API call

---

## The Token Provider Interface

Both providers implement the same interface - they just get the data differently:

```ts
type TokenProvider = {
  getAccessToken: () => Promise<string | null>;
  getRefreshToken: () => Promise<string | null>;
  onTokenRefreshed?: (tokens: AuthTokens) => Promise<void>;
};
```

**Same contract, different implementation:**

```
┌───────────────────────────────────────────────────────────────────┐
│  createServerTokenProvider({ auth })                              │
│  → { provider: TokenProvider, resetCache: () => void }           │
│                                                                   │
│  createClientTokenProvider() / useClientTokenProvider()           │
│  → TokenProvider                                                  │
└──────────────────────────────┬────────────────────────────────────┘
                               │
               ┌───────────────┴───────────────┐
               ▼                               ▼
       ┌───────────────┐               ┌───────────────┐
       │    Server     │               │    Client     │
       │   auth() →    │               │ useSession()  │
       │   read cookie │               │  → HTTP →     │
       │               │               │   read cookie │
       └───────────────┘               └───────────────┘
```

---

## When to Use Which?

| You're writing...                          | Use this provider                                          |
| ------------------------------------------ | ---------------------------------------------------------- |
| Server Component (`async function Page()`) | `const { provider } = createServerTokenProvider({ auth })` |
| Server Action (`'use server'`)             | `const { provider } = createServerTokenProvider({ auth })` |
| Route Handler (`app/api/*/route.ts`)       | `const { provider } = createServerTokenProvider({ auth })` |
| Client Component (`'use client'`)          | `useClientTokenProvider()`                                 |
| Non-React client code                      | `createClientTokenProvider()`                              |

---

## Summary

**Q: Why two providers?**

**A:** Because getting tokens works differently on server vs client:

- **Server**: Direct cookie access via `auth()`
- **Client**: HTTP request to `/api/auth/session`

One provider cannot do both because the underlying APIs (`auth()` vs `getSession()`) only work in their respective environments.

**Think of it as:**

- Same destination (get the token)
- Different vehicles (server API vs client API)
- Different roads (direct cookie vs HTTP request)
