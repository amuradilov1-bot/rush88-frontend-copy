import { useCallback } from 'react';
import { signIn } from 'next-auth/react';
import { TFunction } from 'i18next';
import {
  ApiError,
  AuthLoginMethod,
  AuthResponse,
  register,
  sendCode,
  sendOtp,
  API_ERROR_CODES,
  verifyCode,
} from '@casino/api';
import { AUTH_ROUTES, stripUrlPrefixes, withMinDuration } from '@casino/utils';
import { UseFormReturn } from 'react-hook-form';
import { AuthFlowState, AuthMode, AuthSigningProcessMethod } from '../types';
import { AuthSchema } from '../schemas/auth.schema';
import { getContactValue, getOtpSendType, getOtpVerifyType } from '../utils';
import { useAuthFlowStateProps } from './useAuthFlowState';
import { AuthErrorHandler } from './useAuthErrorHandler';

export type UseAuthOperationsParams = {
  mode: AuthMode;
  loginMethod: AuthLoginMethod;
  signingProcessMethod: AuthSigningProcessMethod;
  form: UseFormReturn<AuthSchema>;
  authFlowState: useAuthFlowStateProps;
  confirmationCode: {
    sentTo: string | null | undefined;
    setSentTo: (value: string | null | undefined) => void;
    clearSentTo: (redirectPath?: string) => void;
  };
  errorHandler: AuthErrorHandler;
  t: TFunction;
  onSubmit?: (
    values: AuthSchema & { verificationCode?: string },
  ) => void | Promise<void>;
};

export type AuthOperations = {
  handleSubmit: (values: AuthSchema) => Promise<void>;
  handleVerify: (code: string) => Promise<void>;
  handleResend: () => Promise<void>;
  handleBack: () => void;
};

export const useAuthOperations = ({
  mode,
  loginMethod,
  signingProcessMethod,
  form,
  authFlowState,
  confirmationCode,
  errorHandler,
  t,
  onSubmit,
}: UseAuthOperationsParams): AuthOperations => {
  const {
    setFlowState,
    setRegistrationAuthData,
    registrationAuthData,
    resetFlow,
  } = authFlowState;
  const { sentTo, setSentTo, clearSentTo } = confirmationCode;
  const { onApiError } = errorHandler;

  const redirectToMainApp = useCallback(() => {
    window.location.href = window.location.origin;
  }, []);

  const performSignIn = useCallback(
    async (credentials: {
      email?: string;
      phone?: string;
      password?: string;
      otp?: string;
      authData?: AuthResponse;
    }): Promise<boolean> => {
      const result = await signIn('credentials', {
        email: credentials.email,
        phone: credentials.phone,
        password: credentials.password,
        otp: credentials.otp,
        authData: credentials.authData
          ? JSON.stringify(credentials.authData)
          : undefined,
        redirect: false,
      });

      if (!result || result.error) {
        const errorCode =
          result?.code ?? result?.error ?? API_ERROR_CODES.UNKNOWN_ERROR;
        throw new ApiError(errorCode, errorCode, result?.status);
      }

      return true;
    },
    [],
  );

  const handleSignUpFlow = useCallback(
    async (values: AuthSchema) => {
      setFlowState(AuthFlowState.registering);
      const authData = await withMinDuration(() =>
        register({
          email:
            loginMethod === AuthLoginMethod.email ? values.email : undefined,
          phone:
            loginMethod === AuthLoginMethod.phone ? values.phone : undefined,
          password: values.password || '',
        }),
      );
      setRegistrationAuthData(authData);

      setFlowState(AuthFlowState.sending_code);
      const contactValue = getContactValue(loginMethod, values) || sentTo || '';
      await withMinDuration(() =>
        sendCode(contactValue, loginMethod, {
          tokenProvider: {
            getAccessToken: async () => authData?.auth.access_token ?? null,
            getRefreshToken: async () => authData?.auth.refresh_token ?? null,
          },
        }),
      );

      setSentTo(contactValue);
      setFlowState(AuthFlowState.form);
    },
    [loginMethod, setFlowState, setRegistrationAuthData, setSentTo, sentTo],
  );

  const handleSignInWithPassword = useCallback(
    async (values: AuthSchema) => {
      setFlowState(AuthFlowState.signing_in);
      const success = await performSignIn({
        email: loginMethod === AuthLoginMethod.email ? values.email : undefined,
        phone: loginMethod === AuthLoginMethod.phone ? values.phone : undefined,
        password: values.password,
      });
      if (success) {
        await onSubmit?.(values);
        redirectToMainApp();
      }
    },
    [loginMethod, setFlowState, performSignIn, onSubmit, redirectToMainApp],
  );

  const handleSignInWithOtp = useCallback(
    async (
      contactValue: string | undefined,
      contactType: ReturnType<typeof getOtpSendType>,
    ) => {
      setFlowState(AuthFlowState.sending_code);
      await withMinDuration(() =>
        sendOtp(contactValue || sentTo || '', contactType),
      );
      setSentTo(contactValue);
      setFlowState(AuthFlowState.form);
    },
    [setFlowState, setSentTo, sentTo],
  );

  const handleSubmit = useCallback(
    async (values: AuthSchema) => {
      form.clearErrors();

      const contactValue = getContactValue(loginMethod, values);
      const contactType = getOtpSendType(loginMethod);

      if (mode === AuthMode.signUp) {
        try {
          await handleSignUpFlow(values);
        } catch (error) {
          onApiError(error);
        }
        return;
      }

      const isSignInWithPassword =
        signingProcessMethod === AuthSigningProcessMethod.password;

      if (isSignInWithPassword) {
        try {
          await handleSignInWithPassword(values);
        } catch (error) {
          onApiError(error);
        }
      } else {
        try {
          await handleSignInWithOtp(contactValue, contactType);
        } catch (error) {
          onApiError(error);
        }
      }
    },
    [
      form,
      loginMethod,
      mode,
      handleSignUpFlow,
      onApiError,
      signingProcessMethod,
      handleSignInWithPassword,
      handleSignInWithOtp,
    ],
  );

  const handleBack = useCallback(() => {
    resetFlow();
    clearSentTo(
      stripUrlPrefixes(
        mode === AuthMode.signIn ? AUTH_ROUTES.LOGIN : AUTH_ROUTES.REGISTER,
        1,
      ),
    );
  }, [resetFlow, clearSentTo, mode]);

  const handleRegistrationVerify = useCallback(
    async (
      code: string,
      contactValue: string | undefined,
      contactType: ReturnType<typeof getOtpVerifyType>,
    ) => {
      setFlowState(AuthFlowState.verifying_registration);
      const accessToken = registrationAuthData?.auth.access_token;
      const refreshToken = registrationAuthData?.auth.refresh_token;
      await withMinDuration(() =>
        verifyCode(contactValue || sentTo || '', code, contactType, {
          tokenProvider: {
            getAccessToken: async () => accessToken ?? null,
            getRefreshToken: async () => refreshToken ?? null,
          },
        }),
      );

      setFlowState(AuthFlowState.signing_in);
      const success = await performSignIn({
        authData: registrationAuthData,
      });

      if (success) {
        redirectToMainApp();
      }
    },
    [
      setFlowState,
      performSignIn,
      registrationAuthData,
      redirectToMainApp,
      sentTo,
    ],
  );

  const handleOtpSignInVerify = useCallback(
    async (code: string, values: AuthSchema) => {
      setFlowState(AuthFlowState.signing_in);
      const success = await performSignIn({
        email: loginMethod === AuthLoginMethod.email ? values.email : undefined,
        phone: loginMethod === AuthLoginMethod.phone ? values.phone : undefined,
        otp: code,
      });

      if (success) {
        redirectToMainApp();
      }
    },
    [loginMethod, setFlowState, performSignIn, redirectToMainApp],
  );

  const handleVerify = useCallback(
    async (code: string) => {
      const values = form.getValues();
      if (!values) return;

      const contactValue = getContactValue(loginMethod, values);
      const contactType = getOtpVerifyType(loginMethod);

      try {
        if (mode === AuthMode.signUp && registrationAuthData) {
          await handleRegistrationVerify(code, contactValue, contactType);
          return;
        }

        await handleOtpSignInVerify(code, values);
      } catch (error) {
        setFlowState(AuthFlowState.form);
        throw error;
      }
    },
    [
      form,
      loginMethod,
      mode,
      registrationAuthData,
      handleRegistrationVerify,
      handleOtpSignInVerify,
      setFlowState,
    ],
  );

  const handleResend = useCallback(async () => {
    const values = form.getValues();
    const contactValue = getContactValue(loginMethod, values) || sentTo || '';
    const contactType = getOtpSendType(loginMethod);

    try {
      if (mode === AuthMode.signUp && registrationAuthData) {
        const accessToken = registrationAuthData.auth.access_token;
        const refreshToken = registrationAuthData.auth.refresh_token;
        await withMinDuration(() =>
          sendCode(contactValue, loginMethod, {
            tokenProvider: {
              getAccessToken: async () => accessToken ?? null,
              getRefreshToken: async () => refreshToken ?? null,
            },
          }),
        );
      } else {
        await withMinDuration(() => sendOtp(contactValue || '', contactType));
      }
    } catch (error) {
      setFlowState(AuthFlowState.form);
      throw error;
    }
  }, [form, loginMethod, sentTo, setFlowState, registrationAuthData, mode]);

  return {
    handleSubmit,
    handleVerify,
    handleResend,
    handleBack,
  };
};
