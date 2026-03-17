# ADR-001: Multizone Theme Architecture for Multi-Brand Support

**Status:** Accepted
**Date:** 2026-01-29
**Deciders:** Krystian Adamczak

## Context

Platform serves multiple brands (rush88, themeB, etc.) from shared codebase. Each brand requires distinct visual identity while sharing business logic. Pages must be generated at build time (SSG) rather than request time (SSR) for performance.

### Constraints

- Build-time page generation required
- Single codebase, multiple brands
- Shared modules (account) must render with correct brand theme
- Independent deployment of brand apps
- Asset isolation between apps

## Decision

Implement host-based theme routing with path-namespaced layouts in Next.js multizone architecture.

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                       Traefik                               │
│                   (Reverse Proxy)                           │
│  ┌─────────────────────────────────────────────────────┐    │
│  │ /login, /register, /account → account:3001          │    │
│  │ /* → main:3000                                      │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                           │
       ┌───────────────────┼───────────────────┐
       ▼                                       ▼
┌──────────────────┐                  ┌──────────────────┐
│   rush88 App     │                  │  Account Module  │
│   (port 3000)    │                  │   (port 3001)    │
│                  │                  │                  │
│ layout.tsx       │                  │ proxy.ts         │
│   imports        │                  │   resolveTheme() │
│   rush88/        │                  │     ↓            │
│   theme.css      │                  │ host detection   │
│                  │                  │     ↓            │
└──────────────────┘                  │ path rewrite     │
                                      │   /rush88/*      │
                                      │   /themeB/*      │
                                      │     ↓            │
                                      │ layout loads     │
                                      │ theme-specific   │
                                      │ CSS              │
                                      └──────────────────┘
```

### Components

#### 1. Theme Library (`@casino/theme`)

Centralized CSS exports via package.json:

```json
{
  "exports": {
    "./rush88/theme.css": "./src/styles/rush88/theme.css",
    "./themeB/theme.css": "./src/styles/themeB/theme.css"
  }
}
```

Structure:

```
libs/theme/src/
├── styles/
│   ├── shared.css           # Base tokens + Tailwind
│   ├── rush88/theme.css     # Brand overrides
│   └── themeB/theme.css     # Brand overrides
└── themeResolver.ts         # Host detection logic
```

#### 2. Theme Resolver (Middleware)

Detects brand from request host, rewrites path:

```typescript
export const resolveTheme = (request: NextRequest) => {
  const host = request.headers.get("host") ?? "";

  if (host.includes("rush88.com")) {
    request.nextUrl.pathname = `/rush88${url.pathname}`;
  }
  if (host.includes("localhost")) {
    request.nextUrl.pathname = `/themeB${url.pathname}`;
  }
};
```

#### 3. Account Module Routing

Path-namespaced directories with shared implementation:

```
app/[locale]/
├── _base/              # Shared page implementations
│   ├── login/page.tsx
│   └── register/page.tsx
├── rush88/
│   ├── layout.tsx      # imports rush88/theme.css
│   └── login/page.tsx  # re-exports from _base
└── themeB/
    ├── layout.tsx      # imports themeB/theme.css
    └── login/page.tsx  # re-exports from _base
```

Page re-export pattern:

```typescript
// [locale]/rush88/login/page.tsx
export { default } from "../../_base/login/page";
```

#### 4. Main App Theme Import

Root layout imports brand-specific theme:

```typescript
// apps/rush88/src/app/layout.tsx
import "@casino/theme/rush88/theme.css";
```

#### 5. Traefik Routing

Priority-based URL routing:

| Route            | Priority | Service      | Action        |
| ---------------- | -------- | ------------ | ------------- |
| `/login/_next/*` | 100      | account:3001 | Strip prefix  |
| `/login`         | 50       | account:3001 | Forward as-is |
| `/*`             | 1        | main:3000    | Default       |

## Consequences

### Positive

- **Build-time generation**: All theme variants pre-rendered, no runtime theme switching
- **Code reuse**: Single `_base` implementation, multiple theme presentations
- **Asset isolation**: Separate asset prefixes prevent conflicts
- **Independent scaling**: Brand apps deploy independently
- **CSS variable tokens**: UI components remain brand-agnostic

### Negative

- **Directory duplication**: Theme folders mirror each other (mitigated by re-exports)
- **Domain coupling**: Theme detection tied to hostnames (centralized in themeResolver)
- **Routing complexity**: Multiple layers (Traefik → Next.js rewrites → path rewrite)
- **New brand overhead**: Adding brand requires new theme folder + CSS + resolver mapping

### Neutral

- Theme selection at layout level, not component level
- Main app maintains rewrite config for module proxying

## Alternatives Considered

### 1. Runtime Theme Switching (CSS-in-JS)

**Rejected**: Requires SSR, prevents build-time optimization.

## Implementation Checklist

Adding a new brand requires:

1. Create `libs/theme/src/styles/{brand}/theme.css`
2. Add export in `libs/theme/package.json`
3. Add host detection in `themeResolver.ts`
4. Create `apps/modules/account/src/app/[locale]/{brand}/` directory
5. Add layout importing brand theme
6. Add page re-exports from `_base`
7. Update Traefik routing if new domains
