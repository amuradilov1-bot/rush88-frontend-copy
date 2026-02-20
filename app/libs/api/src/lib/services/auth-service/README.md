# Auth Service API - Generic Endpoint Architecture

A scalable, type-safe architecture for managing 100+ API endpoints with Go/PHP backend routing via feature flags.

## 🎯 Architecture Overview

This library provides a **zero-boilerplate** system for creating API endpoints that automatically route between Go and PHP implementations based on feature flags.

## 🚀 Quick Start - Adding New Endpoints

### Simple GET Endpoint (3 lines!)

```typescript
// Step 1: Create endpoint
import { createSimpleEndpoint } from '../core/factory';
import { getProfile as go } from './profile.go';
import { getProfile as php } from './profile.php';

export const getProfile = createSimpleEndpoint<Profile>({ go, php }, 'PROFILE_FLAG');

// Step 2: Create query hook
import { createQueryHook } from '../core/hooks';
const { useQuery } = createQueryHook<Profile, void>(
  ['auth-service', 'profile'],
  (_, opts) => getProfile(opts)
);
export const useGetProfileQuery = useQuery;
```

### POST/PUT Endpoint with Parameters

```typescript
import { createEndpoint } from '../core/factory';
export const updateProfile = createEndpoint<Profile, UpdateParams>({ go, php }, 'PROFILE_FLAG');

import { createMutationHook } from '../core/hooks';
export const useUpdateProfileMutation = createMutationHook<Profile, UpdateParams>(updateProfile);
```

### DELETE Endpoint

```typescript
export const deleteAvatar = createSimpleEndpoint<void>({ go, php }, 'AVATAR_FLAG');

import { createSimpleMutationHook } from '../core/hooks';
export const useDeleteAvatarMutation = createSimpleMutationHook<void>(deleteAvatar);
```

## 📖 Usage

```tsx
// Query
const { data } = useGetProfileQuery({
  query: { staleTime: 5 * 60 * 1000 },
  request: { forceNew: true }, // Force Go, or omit to use feature flag
});

// Mutation
const { mutate } = useUpdateProfileMutation({
  mutation: {
    onSuccess: () => console.log('Done!'),
  },
});
mutate({ bio: 'New bio' });
```

## ✨ Features

- **10 lines per endpoint** instead of 50+
- **Full TypeScript inference** throughout
- **Automatic feature flag routing** between Go/PHP
- **React Query integration** with cache management
- **Zero boilerplate** - factories handle everything

See [../core/EXAMPLES.ts](../core/EXAMPLES.ts) for comprehensive examples.
