import { TFunction } from 'i18next';
import { isApiError } from '@casino/api';
import { ERROR_NAMESPACE } from '../locales';

export const getErrorMessage = (
  error: unknown,
  t: TFunction,
  interpolation?: Record<string, string>,
): string => {
  if (isApiError(error)) {
    // TODO: Log the error to an external service for further analysis

    return t(`errors.${error.code}`, {
      ns: ERROR_NAMESPACE,
      defaultValue: t('errors.UNKNOWN_ERROR', { ns: ERROR_NAMESPACE }),
      ...interpolation,
    });
  }

  // TODO: Log the error to an external service for further analysis

  return t('errors.UNKNOWN_ERROR', { ns: ERROR_NAMESPACE });
};
