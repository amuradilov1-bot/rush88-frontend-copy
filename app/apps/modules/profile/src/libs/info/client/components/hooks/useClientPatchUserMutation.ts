'use client';

import { useQueryClient } from '@tanstack/react-query';
import {
  authServiceUserQueryKey,
  useClientTokenProvider,
  usePatchUserMutation,
} from '@rush88/api';

type ClientPatchUserMutationConfig = {
  onSuccess?: () => void | Promise<void>;
};

export const useClientPatchUserMutation = (
  config?: ClientPatchUserMutationConfig,
) => {
  const queryClient = useQueryClient();
  const tokenProvider = useClientTokenProvider();

  return usePatchUserMutation({
    request: { forceLegacy: true, tokenProvider, isServer: false },
    mutation: {
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: authServiceUserQueryKey(undefined, { forceLegacy: true }),
        });
        await config?.onSuccess?.();
      },
    },
  });
};
