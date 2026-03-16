import type { AuthFetchOptions } from '../../../fetch';
import type { EndpointOptions } from '../../core/types';
import { createEndpoint } from '../../core/factory';
import { getUser as getUserGo, patchUser as patchUserGo } from './user.go';
import { getUser as getUserPhp, patchUser as patchUserPhp } from './user.php';
import type { User } from './user.types';

export const AUTH_SERVICE_USER_V2_FLAG = 'AUTH_SERVICE_GO_ENABLED';

export type GetUserOptions = EndpointOptions &
  Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>;

const getUserEndpoint = createEndpoint<User, GetUserOptions>(
  { go: getUserGo, php: getUserPhp },
  AUTH_SERVICE_USER_V2_FLAG,
);

export const getUser = (options?: GetUserOptions): Promise<User> =>
  getUserEndpoint(options ?? ({} as GetUserOptions), options);

export type PatchUserOptions = EndpointOptions &
  Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>;

export type PatchUserParams = { data: Partial<User> } & PatchUserOptions;

const patchUserEndpoint = createEndpoint<unknown, PatchUserParams>(
  {
    go: params => patchUserGo(params.data, params),
    php: params => patchUserPhp(params.data, params),
  },
  AUTH_SERVICE_USER_V2_FLAG,
);

export const patchUser = (
  data: Partial<User>,
  options?: PatchUserOptions,
): Promise<unknown> => patchUserEndpoint({ data, ...options }, options);
