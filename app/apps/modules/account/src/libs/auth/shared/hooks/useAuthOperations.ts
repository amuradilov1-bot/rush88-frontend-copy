import { useCallback } from 'react';
import { signIn } from 'next-auth/react';
import { TFunction } from 'i18next';
import {
  AuthLoginMethod,
  AuthResponse,
  register,
  sendOtp,
  verifyOtp,
} from '@rush88/api';
import { UseFormReturn } from 'react-hook-form';
import { AuthFlowState, AuthMode, AuthSigningProcessMethod } from '../types';
import { AuthSchema } from '../schemas/auth.schema';
import { getContactValue, getOtpSendType, getOtpVerifyType } from '../utils';
import { AUTH_ROUTES } from '@/libs/common/shared/routes';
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
  const { setSentTo, clearSentTo } = confirmationCode;
  const { onApiError, onSignInError } = errorHandler;

  const redirectToMainApp = useCallback(() => {
    window.location.href = process.env.NEXT_PUBLIC_RUSH88_APP_URL || '/';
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

      if (result?.error) {
        onSignInError(result.error);
        return false;
      }

      return true;
    },
    [onSignInError],
  );

  const handleSignUpFlow = useCallback(
    async (
      values: AuthSchema,
      contactValue: string | undefined,
      contactType: ReturnType<typeof getOtpSendType>,
    ) => {
      setFlowState(AuthFlowState.registering);
      const authData = await register({
        email: loginMethod === AuthLoginMethod.email ? values.email : undefined,
        phone: loginMethod === AuthLoginMethod.phone ? values.phone : undefined,
        password: values.password || '',
      });
      setRegistrationAuthData(authData);

      setFlowState(AuthFlowState.sending_code);
      await sendOtp(contactValue || '', contactType);

      setSentTo(contactValue);
      setFlowState(AuthFlowState.form);
    },
    [loginMethod, setFlowState, setRegistrationAuthData, setSentTo],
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
      await sendOtp(contactValue || '', contactType);
      setSentTo(contactValue);
      setFlowState(AuthFlowState.form);
    },
    [setFlowState, setSentTo],
  );

  const handleSubmit = useCallback(
    async (values: AuthSchema) => {
      form.clearErrors();

      const contactValue = getContactValue(loginMethod, values);
      const contactType = getOtpSendType(loginMethod);

      if (mode === AuthMode.signUp) {
        try {
          await handleSignUpFlow(values, contactValue, contactType);
        } catch (error) {
          onApiError(error);
        }
        return;
      }

      const isSignInWithPassword =
        signingProcessMethod === AuthSigningProcessMethod.password;

      if (isSignInWithPassword) {
        await handleSignInWithPassword(values);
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
      mode === AuthMode.signIn ? AUTH_ROUTES.LOGIN : AUTH_ROUTES.REGISTER,
    );
  }, [resetFlow, clearSentTo, mode]);

  const handleRegistrationVerify = useCallback(
    async (
      code: string,
      contactValue: string | undefined,
      contactType: ReturnType<typeof getOtpVerifyType>,
    ) => {
      setFlowState(AuthFlowState.verifying_registration);
      await verifyOtp(contactValue || '', code, contactType);

      setFlowState(AuthFlowState.signing_in);
      const success = await performSignIn({
        authData: registrationAuthData,
      });

      if (success) {
        redirectToMainApp();
      }
    },
    [setFlowState, performSignIn, registrationAuthData, redirectToMainApp],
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
        onApiError(error);
      }
    },
    [
      form,
      loginMethod,
      mode,
      registrationAuthData,
      handleRegistrationVerify,
      handleOtpSignInVerify,
      onApiError,
    ],
  );

  const handleResend = useCallback(async () => {
    const values = form.getValues();
    const contactValue = getContactValue(loginMethod, values);
    const contactType = getOtpSendType(loginMethod);

    try {
      await sendOtp(contactValue || '', contactType);
    } catch (error) {
      onApiError(error);
    }
  }, [form, loginMethod, onApiError]);

  return {
    handleSubmit,
    handleVerify,
    handleResend,
    handleBack,
  };
};
