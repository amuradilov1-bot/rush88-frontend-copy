/**
 * EXAMPLE: How to add new endpoints using the generic structure
 *
 * This architecture makes it trivial to add 100+ endpoints with minimal boilerplate.
 * Just follow these patterns:
 */

// ============================================================================
// EXAMPLE 1: Simple GET endpoint (no parameters)
// ============================================================================

// Step 1: Create implementation files
// File: profile.go.ts
/*
import { fetchWrapper } from '@rush88/api';
import { AUTH_SERVICE_BASE_URL } from '../core/config';

export type Profile = {
  id: string;
  bio: string;
};

export async function getProfile(): Promise<Profile> {
  return fetchWrapper(`${AUTH_SERVICE_BASE_URL}/auth-service/v2/profile`, {
    method: 'GET',
  });
}
*/

// File: profile.php.ts
/*
import { fetchWrapper } from '@rush88/api';
import { AUTH_SERVICE_BASE_URL } from '../core/config';

export type Profile = {
  id: string;
  bio: string;
};

export async function getProfile(): Promise<Profile> {
  return fetchWrapper(`${AUTH_SERVICE_BASE_URL}/auth-service/v1/profile`, {
    method: 'GET',
  });
}
*/

// Step 2: Create endpoint with factory (3 lines!)
// File: profile.ts
/*
import { createSimpleEndpoint } from '../core/factory';
import { getProfile as go } from './profile.go';
import { getProfile as php, type Profile } from './profile.php';

export type { Profile };

export const getProfile = createSimpleEndpoint<Profile>(
  { go, php },
  'PROFILE_GO_ENABLED',
);
*/

// Step 3: Create query hook (3 lines!)
// File: useGetProfileQuery.ts
/*
import { createQueryHook } from '../core/hooks';
import { getProfile, type Profile } from './profile';

const { useQuery, getQueryKey } = createQueryHook<Profile, void>(
  ['auth-service', 'profile'],
  (_, options) => getProfile(options),
);

export const useGetProfileQuery = useQuery;
export const getProfileQueryKey = getQueryKey;
*/

// ============================================================================
// EXAMPLE 2: POST endpoint with parameters
// ============================================================================

// Step 1: Define types and implementations
// File: updateProfile.go.ts
/*
import { fetchWrapper } from '@rush88/api';
import { AUTH_SERVICE_BASE_URL } from '../core/config';
import type { Profile } from './profile';

export type UpdateProfileParams = {
  bio: string;
  avatar?: string;
};

export async function updateProfile(params: UpdateProfileParams): Promise<Profile> {
  return fetchWrapper(`${AUTH_SERVICE_BASE_URL}/auth-service/v2/profile`, {
    method: 'PUT',
    body: JSON.stringify(params),
  });
}
*/

// Step 2: Create endpoint with factory
// File: updateProfile.ts
/*
import { createEndpoint } from '../core/factory';
import { updateProfile as updateProfileGo, type UpdateProfileParams } from './updateProfile.go';
import { updateProfile as updateProfilePhp } from './updateProfile.php';
import type { Profile } from './profile';

export type { UpdateProfileParams };

export const updateProfile = createEndpoint<Profile, UpdateProfileParams>(
  { go: updateProfileGo, php: updateProfilePhp },
  'PROFILE_GO_ENABLED',
);
*/

// Step 3: Create mutation hook (3 lines!)
// File: useUpdateProfileMutation.ts
/*
import { createMutationHook } from '../core/hooks';
import { updateProfile, type UpdateProfileParams } from './updateProfile';
import type { Profile } from './profile';

export const useUpdateProfileMutation = createMutationHook<Profile, UpdateProfileParams>(
  updateProfile,
);
*/

// ============================================================================
// EXAMPLE 3: DELETE endpoint (no params, like avatar)
// ============================================================================

// File: deleteAccount.ts (all in one!)
/*
import { createSimpleEndpoint } from '../core/factory';
import { fetchWrapper } from '@rush88/api';
import { AUTH_SERVICE_BASE_URL } from '../core/config';

// Go implementation
const deleteAccountGo = () =>
  fetchWrapper(`${AUTH_SERVICE_BASE_URL}/auth-service/v2/account`, {
    method: 'DELETE',
  });

// PHP implementation
const deleteAccountPhp = () =>
  fetchWrapper(`${AUTH_SERVICE_BASE_URL}/auth-service/v1/account`, {
    method: 'DELETE',
  });

export const deleteAccount = createSimpleEndpoint<void>(
  { go: deleteAccountGo, php: deleteAccountPhp },
  'DELETE_ACCOUNT_GO_ENABLED',
);
*/

// Mutation hook (1 line!)
/*
import { createSimpleMutationHook } from '../core/hooks';
import { deleteAccount } from './deleteAccount';

export const useDeleteAccountMutation = createSimpleMutationHook<void>(deleteAccount);
*/

// ============================================================================
// USAGE IN COMPONENTS
// ============================================================================

/*
// Using query hook
function ProfileComponent() {
  const { data, isLoading, error } = useGetProfileQuery({
    query: {
      staleTime: 5 * 60 * 1000,
      enabled: true,
    },
    request: {
      forceNew: false, // or use feature flag
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return <div>{data?.bio}</div>;
}

// Using mutation hook
function UpdateProfileForm() {
  const { mutate, isPending } = useUpdateProfileMutation({
    mutation: {
      onSuccess: (data) => {
        console.log('Profile updated!', data);
      },
      onError: (error) => {
        console.error('Failed to update profile', error);
      },
    },
  });

  const handleSubmit = (bio: string) => {
    mutate({ bio });
  };

  return <form onSubmit={(e) => { e.preventDefault(); handleSubmit('New bio'); }}>
    <button disabled={isPending}>Update Profile</button>
  </form>;
}
*/

// ============================================================================
// BENEFITS OF THIS ARCHITECTURE
// ============================================================================
/*
1. **Minimal Boilerplate**: Add new endpoints in ~10 lines instead of 50+
2. **Type Safety**: Full TypeScript inference throughout
3. **Consistent Patterns**: Every endpoint follows the same structure
4. **Feature Flag Support**: Built-in Go/PHP routing with flags
5. **React Query Integration**: Automatic query key management, caching, etc.
6. **Scalable**: Easily add 100+ endpoints without code duplication
7. **Testable**: Easy to mock implementations for testing
8. **Maintainable**: Changes to core logic apply to all endpoints
*/

export {};
