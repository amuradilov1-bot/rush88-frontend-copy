'use client';

import { useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const CONFIRMATION_CODE_SENT_TO_PARAM = 'confirmationCodeSentTo';

export const useConfirmationCodeSentTo = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const confirmationCodeSentTo = useMemo(() => {
    const rawValue = searchParams.get(CONFIRMATION_CODE_SENT_TO_PARAM);
    return rawValue ? decodeURIComponent(rawValue) : null;
  }, [searchParams]);

  const setConfirmationCodeSentTo = useCallback(
    (value: string | null | undefined) => {
      if (!value) return;
      const params = new URLSearchParams(searchParams.toString());
      params.set(CONFIRMATION_CODE_SENT_TO_PARAM, encodeURIComponent(value));
      router.push(`?${params.toString()}`);
    },
    [router, searchParams],
  );

  const clearConfirmationCodeSentTo = useCallback(
    (redirectTo?: string) => {
      if (redirectTo) {
        router.push(redirectTo);
        return;
      }

      const params = new URLSearchParams(searchParams.toString());
      params.delete(CONFIRMATION_CODE_SENT_TO_PARAM);
      const query = params.toString();
      router.push(query ? `?${query}` : '?');
    },
    [router, searchParams],
  );

  return {
    sentTo: confirmationCodeSentTo,
    setSentTo: setConfirmationCodeSentTo,
    clearSentTo: clearConfirmationCodeSentTo,
  };
};
