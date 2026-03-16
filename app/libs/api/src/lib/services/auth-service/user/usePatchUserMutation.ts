import { createMutationHook } from '../../core/hooks';
import type { MutationHookOptions } from '../../core/types';
import { patchUser } from './user';
import type { PatchUserOptions } from './user';
import type { User } from './user.types';

type PatchUserPayload = Partial<User>;

type PatchUserRequestOptions = PatchUserOptions;

type UsePatchUserMutationOptions = Omit<
  MutationHookOptions<unknown, PatchUserPayload>,
  'request'
> & {
  request?: PatchUserRequestOptions;
};

const usePatchUserMutationBase = createMutationHook<unknown, PatchUserPayload>(
  (params, options) => patchUser(params, options as PatchUserOptions),
);

export const usePatchUserMutation = (options?: UsePatchUserMutationOptions) => {
  return usePatchUserMutationBase(
    options as MutationHookOptions<unknown, PatchUserPayload>,
  );
};
