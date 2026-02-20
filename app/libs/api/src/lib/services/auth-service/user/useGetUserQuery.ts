import { createQueryHook } from '../../core/hooks';
import { getUser, type User } from './user';

const { useQuery, getQueryKey } = createQueryHook<User, void>(
  ['auth-service', 'user'],
  (_, options) => getUser(options),
);

export const useGetUserQuery = useQuery;
export const getUserQueryKey = getQueryKey;
