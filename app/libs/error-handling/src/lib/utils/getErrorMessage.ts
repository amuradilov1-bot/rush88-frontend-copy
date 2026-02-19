import { TFunction } from 'i18next';
import { isApiError } from '@rush88/api';

export const getErrorMessage = (
  error: unknown,
  t: TFunction,
  interpolation?: Record<string, string>,
): string => {
  if (isApiError(error)) {
    // TODO: Log the error to an external service for further analysis

    return t(`errors.${error.code}`, {
      defaultValue: t('errors.UNKNOWN_ERROR'),
      ...interpolation,
    });
  }

  // TODO: Log the error to an external service for further analysis

  return t('errors.UNKNOWN_ERROR');
};
