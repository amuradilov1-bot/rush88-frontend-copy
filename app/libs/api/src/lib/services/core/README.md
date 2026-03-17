# Services Core — Generic Endpoint/Hook Factories

Reusable infrastructure for creating API endpoints that route between Go and PHP implementations via feature flags.

## Functions

| Function | Purpose |
|----------|---------|
| `createEndpoint<T, P>(impls, flagKey)` | Endpoint with params — POST, PUT, GET with params |
| `createSimpleEndpoint<T>(impls, flagKey)` | No-param endpoint — GET, DELETE (no body) |
| `createQueryHook<T, P>(keyPrefix, fetcher)` | React Query hook for fetching data |
| `createMutationHook<T, P>(mutationFn)` | React Query hook for mutations with params |
| `createSimpleMutationHook<T>(mutationFn)` | React Query hook for mutations without params |

## Usage

```typescript
import {
  createSimpleEndpoint,
  createEndpoint,
  createQueryHook,
  createMutationHook,
  createSimpleMutationHook,
} from '@casino/api';

// GET endpoint
export const getResource = createSimpleEndpoint<Resource>(
  { go: getResourceGo, php: getResourcePhp },
  'RESOURCE_GO_ENABLED',
);

// POST endpoint with params
export const updateResource = createEndpoint<Resource, UpdateParams>(
  { go: updateResourceGo, php: updateResourcePhp },
  'RESOURCE_GO_ENABLED',
);

// Query hook
const { useQuery, getQueryKey } = createQueryHook<Resource, void>(
  ['service', 'resource'],
  (_, opts) => getResource(opts),
);

// Mutation hook
export const useUpdateResourceMutation =
  createMutationHook<Resource, UpdateParams>(updateResource);
```

## Endpoint Options

```typescript
{
  forceNew?: boolean;      // Force Go implementation
  forceLegacy?: boolean;   // Force PHP implementation
  flagKey?: string;        // Override flag key
  flagDefault?: boolean;   // Default flag value (core default: true)
  signal?: AbortSignal;    // Request cancellation
}
```

See [EXAMPLES.ts](./EXAMPLES.ts) for comprehensive examples.
