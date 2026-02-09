import { useCallback } from 'react';
import { ApiError, AuthLoginMethod } from '@rush88/api';
import { TFunction } from 'i18next';
import { UseFormReturn } from 'react-hook-form';
import { AuthSchema } from '../../shared/schemas/auth.schema';
import { getContactLabelKey, getContactFieldName } from '../../shared/utils';
import { AuthFlowState } from '../types/AuthFlowState';

export type AuthErrorHandler = {
  onApiError: (error: unknown) => void;
  onSignInError: (resultError: string) => void;
};

export const useAuthErrorHandler = (
  loginMethod: AuthLoginMethod,
  t: TFunction,
  form: UseFormReturn<AuthSchema>,
  setFlowState: (state: AuthFlowState) => void,
): AuthErrorHandler => {
  const getTranslatedError = useCallback(
    (errorCode: string) => {
      return t(`account.errors.${errorCode}`, {
        contact: t(getContactLabelKey(loginMethod)),
      });
    },
    [loginMethod, t],
  );

  const setFieldError = useCallback(
    (message: string) => {
      const fieldName = getContactFieldName(loginMethod);
      form.setError(fieldName, { type: 'manual', message });
    },
    [form, loginMethod],
  );

  const onApiError = useCallback(
    (error: unknown) => {
      setFlowState(AuthFlowState.form);
      if (error instanceof ApiError) {
        setFieldError(getTranslatedError(error.code));
      } else {
        setFieldError(t('account.errors.UNKNOWN_ERROR'));
      }
    },
    [getTranslatedError, setFieldError, setFlowState, t],
  );

  const onSignInError = useCallback(
    (resultError: string) => {
      setFlowState(AuthFlowState.form);
      /**
       * resultError is a string code returned from next-auth's authorizeHandler when sign-in fails
       * @see app/apps/modules/account/src/auth.ts
       */
      setFieldError(getTranslatedError(resultError));
    },
    [getTranslatedError, setFieldError, setFlowState],
  );

  return {
    onApiError,
    onSignInError,
  };
};
