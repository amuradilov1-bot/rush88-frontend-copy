'use client';

import { useCallback, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const CONFIRMATION_CODE_SENT_TO_PARAM = 'confirmationCodeSentTo';

export const useConfirmationCodeSentTo = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [localSentTo, setLocalSentTo] = useState<string | null>(() => {
    const rawValue = searchParams.get(CONFIRMATION_CODE_SENT_TO_PARAM);
    return rawValue ? decodeURIComponent(rawValue) : null;
  });

  const setConfirmationCodeSentTo = useCallback(
    (value: string | null | undefined) => {
      if (!value) return;
      setLocalSentTo(value);
      const params = new URLSearchParams(searchParams.toString());
      params.set(CONFIRMATION_CODE_SENT_TO_PARAM, encodeURIComponent(value));
      router.push(`?${params.toString()}`);
    },
    [router, searchParams],
  );

  const clearConfirmationCodeSentTo = useCallback(
    (redirectTo?: string) => {
      setLocalSentTo(null);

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
    sentTo: localSentTo,
    setSentTo: setConfirmationCodeSentTo,
    clearSentTo: clearConfirmationCodeSentTo,
  };
};
