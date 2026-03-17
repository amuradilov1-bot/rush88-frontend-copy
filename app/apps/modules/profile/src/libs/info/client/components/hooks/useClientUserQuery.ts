'use client';

import { useClientTokenProvider, useUserQuery } from '@casino/api';

export const useClientUserQuery = () => {
  const tokenProvider = useClientTokenProvider();

  return useUserQuery({
    query: { staleTime: Infinity },
    request: { forceLegacy: true, tokenProvider, isServer: false },
  });
};
