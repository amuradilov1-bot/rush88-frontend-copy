# 🚀 Quick Reference Card - Auth Service API

## ⚡ Adding New Endpoints (Copy & Paste)

### 1️⃣ Simple GET Endpoint

```typescript
// resource.ts
import { createSimpleEndpoint } from '../core/factory';
import { getResource as go } from './resource.go';
import { getResource as php, type Resource } from './resource.php';

export type { Resource };
export const getResource = createSimpleEndpoint<Resource>(
  { go, php },
  'RESOURCE_GO_FLAG'
);

// useGetResourceQuery.ts
import { createQueryHook } from '../core/hooks';
import { getResource, type Resource } from './resource';

const { useQuery, getQueryKey } = createQueryHook<Resource, void>(
  ['auth-service', 'resource'],
  (_, opts) => getResource(opts)
);

export const useGetResourceQuery = useQuery;
export const getResourceQueryKey = getQueryKey;
```

### 2️⃣ POST/PUT with Parameters

```typescript
// updateResource.ts
import { createEndpoint } from '../core/factory';
import { updateResource as go, type UpdateParams } from './updateResource.go';
import { updateResource as php } from './updateResource.php';

export type { UpdateParams };
export const updateResource = createEndpoint<Resource, UpdateParams>(
  { go, php },
  'RESOURCE_GO_FLAG'
);

// useUpdateResourceMutation.ts
import { createMutationHook } from '../core/hooks';
import { updateResource, type UpdateParams } from './updateResource';

export const useUpdateResourceMutation =
  createMutationHook<Resource, UpdateParams>(updateResource);
```

### 3️⃣ DELETE Endpoint

```typescript
// deleteResource.ts
import { createSimpleEndpoint } from '../core/factory';
import { deleteResource as go } from './deleteResource.go';
import { deleteResource as php } from './deleteResource.php';

export const deleteResource = createSimpleEndpoint<void>({ go, php }, 'RESOURCE_GO_FLAG');

// useDeleteResourceMutation.ts
import { createSimpleMutationHook } from '../core/hooks';
import { deleteResource } from './deleteResource';

export const useDeleteResourceMutation =
  createSimpleMutationHook<void>(deleteResource);
```

## 📦 Implementation Template

```typescript
// resource.go.ts (Go v2 implementation)
import { fetchWrapper } from '@casino/api';
import { AUTH_SERVICE_BASE_URL } from '../config';

export type Resource = {
  id: string;
  // ... fields
};

export async function getResource(): Promise<Resource> {
  return fetchWrapper(`${AUTH_SERVICE_BASE_URL}/auth-service/v2/resource`, {
    method: 'GET',
  });
}

// resource.php.ts (PHP v1 implementation) - same structure, different URL
```

## 🎨 Usage in Components

### Query Hook
```tsx
const { data, isLoading, error, refetch } = useGetResourceQuery({
  query: {
    enabled: true,
    staleTime: 5 * 60 * 1000,  // 5 min
    gcTime: 10 * 60 * 1000,     // 10 min
  },
  request: {
    forceNew: true,              // Force Go
    // forceLegacy: true,        // Force PHP
    // flagKey: 'CUSTOM_FLAG',   // Custom flag
  },
});
```

### Mutation Hook
```tsx
const { mutate, isPending, error } = useUpdateResourceMutation({
  mutation: {
    onSuccess: (data) => {
      console.log('Success!', data);
      queryClient.invalidateQueries(['auth-service', 'resource']);
    },
    onError: (error) => console.error('Error:', error),
  },
  request: { forceNew: true }, // Optional
});

// Trigger mutation
mutate({ id: '123', name: 'Updated' });
```

## 🔑 Key Functions

| Function | Purpose | Use For |
|----------|---------|---------|
| `createSimpleEndpoint<T>` | No-param endpoint | GET, DELETE (no body) |
| `createEndpoint<T, P>` | Endpoint with params | POST, PUT, GET with params |
| `createQueryHook<T, P>` | Query hook | Fetching data |
| `createMutationHook<T, P>` | Mutation with params | POST, PUT |
| `createSimpleMutationHook<T>` | Mutation no params | DELETE |

## 🎯 Endpoint Options

```typescript
{
  forceNew?: boolean;       // Force Go implementation
  forceLegacy?: boolean;    // Force PHP implementation
  flagKey?: string;         // Custom flag key (default: AUTO)
  flagDefault?: boolean;    // Default flag value (default: true)
  signal?: AbortSignal;     // For cancellation
}
```

## 📝 Checklist for New Endpoint

- [ ] Create `.go.ts` implementation (v2 URL)
- [ ] Create `.php.ts` implementation (v1 URL)
- [ ] Export types from one of them
- [ ] Create main file with `create*Endpoint`
- [ ] Create hook file with `create*Hook`
- [ ] Export from package `index.ts`
- [ ] Test with `forceNew` and `forceLegacy`

## 💡 Pro Tips

1. **Import shared config:**
   ```typescript
   import { AUTH_SERVICE_BASE_URL } from '../config';
   ```

2. **Export types from PHP implementation** (usually source of truth):
   ```typescript
   export type Resource = { id: string; name: string };
   ```

3. **Use TypeScript inference** - don't repeat types:
   ```typescript
   // ✅ Good
   const { data } = useGetResourceQuery();
   // data type is inferred automatically

   // ❌ Bad (unnecessary)
   const { data }: { data: Resource } = useGetResourceQuery();
   ```

4. **Consistent naming pattern:**
   - Function: `getResource`, `updateResource`, `deleteResource`
   - Hook: `useGetResourceQuery`, `useUpdateResourceMutation`
   - Query key: `getResourceQueryKey`

5. **Export core types in package index:**
   ```typescript
   export * from './lib/services/core'; // All factories available
   ```

## 🔗 Resources

- [EXAMPLES.ts](../core/EXAMPLES.ts) - Comprehensive examples
- [README.md](./README.md) - Full documentation

## 📊 Stats

- **Before:** ~50 lines per endpoint
- **After:** ~10 lines per endpoint
- **Time saved:** ~80% per endpoint
- **Scalability:** Ready for 100+ endpoints

---

**Happy coding! 🎉** Copy these patterns and create endpoints in minutes.
