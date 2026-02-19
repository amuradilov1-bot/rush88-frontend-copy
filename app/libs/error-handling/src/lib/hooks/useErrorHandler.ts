import { useCallback } from 'react';
import { TFunction } from 'i18next';
import { getErrorMessage } from '../utils';

type ErrorHandlerOptions = {
  t: TFunction;
  onError?: (translatedMessage: string, originalError: unknown) => void;
  interpolation?: Record<string, string>;
};

export const useErrorHandler = ({
  t,
  onError,
  interpolation,
}: ErrorHandlerOptions) => {
  const handleError = useCallback(
    (error: unknown) => {
      const message = getErrorMessage(error, t, interpolation);
      onError?.(message, error);
    },
    [t, onError, interpolation],
  );

  return { handleError };
};
