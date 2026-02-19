import { useCallback, useMemo } from 'react';
import { AuthLoginMethod } from '@rush88/api';
import { TFunction } from 'i18next';
import { UseFormReturn } from 'react-hook-form';
import { useErrorHandler } from '@rush88/error-handling';
import { AuthSchema } from '../../shared/schemas/auth.schema';
import { getContactLabelKey, getContactFieldName } from '../../shared/utils';
import { AuthFlowState } from '../types/AuthFlowState';

export type AuthErrorHandler = {
  onApiError: (error: unknown) => void;
};

export const useAuthErrorHandler = (
  loginMethod: AuthLoginMethod,
  t: TFunction,
  form: UseFormReturn<AuthSchema>,
  setFlowState: (state: AuthFlowState) => void,
): AuthErrorHandler => {
  const onError = useCallback(
    (translatedMessage: string) => {
      setFlowState(AuthFlowState.form);
      const fieldName = getContactFieldName(loginMethod);
      form.setError(fieldName, { type: 'manual', message: translatedMessage });
    },
    [form, loginMethod, setFlowState],
  );

  const interpolation = useMemo(
    () => ({ contact: t(getContactLabelKey(loginMethod)) }),
    [loginMethod, t],
  );

  const { handleError } = useErrorHandler({ t, onError, interpolation });

  return {
    onApiError: handleError,
  };
};
