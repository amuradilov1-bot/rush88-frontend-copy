import { createQueryHook } from '../../core/hooks';
import type { EndpointOptions } from '../../core/types';
import { getUser } from './user';
import type { User } from './user.types';

// No data identity params for getUser — fetches the current user.
// We use EndpointOptions as the "params" type so that `request` accepts
// the full options object (forceLegacy, tokenProvider, isServer, etc.).
const { useQuery, getQueryKey } = createQueryHook<User, EndpointOptions>(
  () => ['auth-service', 'user'], // Only stable prefix — no transport/auth options in key
  (_params, options) => getUser(options),
);

export const useGetUserQuery = useQuery;
export const getUserQueryKey = getQueryKey;
