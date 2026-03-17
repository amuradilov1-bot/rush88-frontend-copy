'use client';

import { useState } from 'react';
import { Form, Toggle, cn } from '@casino/ui';
import { getDefaultCountryCode } from '@casino/utils';
import { useTranslation } from 'react-i18next';
import { AuthLoginMethod } from '@casino/api';

import { AuthFormHeader } from './AuthFormHeader';
import { Fields } from './Fields';
import { LegalNotice } from './LegalNotice';
import { LoadingScreen } from './LoadingScreen';
import { SocialLoginGrid } from './SocialLoginGrid';
import { VerificationCodeScreen } from './VerificationCodeScreen';
import { WalletOptions } from './WalletOptions';
import { AuthFormConfig } from './types';
import {
  useConfirmationCodeSentTo,
  useMergeAuthFormConfig,
} from '@/libs/auth/shared/hooks';
import { authSchema, AuthSchema } from '@/libs/auth/shared/schemas/auth.schema';
import {
  AuthFormValidationMessages,
  AuthMode,
  AuthSigningProcessMethod,
} from '@/libs/auth/shared/types';
import { SlideTransition } from '../SlideTransition';
import {
  useAuthFlowState,
  useAuthErrorHandler,
  useAuthOperations,
} from '@/libs/auth/shared/hooks';
import {
  sendingCodeStates,
  signingInStates,
  verificationLoadingStates,
  getVerificationLoadingText,
} from '@/libs/auth/shared/utils';

export type AuthFormProps = {
  mode?: AuthMode;
  brandConfig?: Partial<AuthFormConfig>;
  onSubmit?: (
    values: AuthSchema & { verificationCode?: string },
  ) => void | Promise<void>;
  onClose?: () => void;
  onResend?: () => void | Promise<void>;
};

export const AuthForm = ({
  onSubmit,
  onClose,
  mode = AuthMode.signUp,
  brandConfig,
}: AuthFormProps) => {
  const { t, i18n } = useTranslation(['common']);
  const config = useMergeAuthFormConfig(brandConfig);
  const confirmationCode = useConfirmationCodeSentTo();

  const [signingProcessMethod, setSigningProcessMethod] =
    useState<AuthSigningProcessMethod>(AuthSigningProcessMethod.password);
  const [loginMethod, setLoginMethod] = useState<AuthLoginMethod>(
    AuthLoginMethod.email,
  );

  const {
    theme = {},
    texts = {},
    links = {},
    socialLogins = [],
    walletOptions = [],
    title = '',
    brandLogo,
    logos = {},
    slots = {},
    callbacks = {},
  } = config;

  const validationMessages: Partial<AuthFormValidationMessages> = {
    emailRequired: texts.validationEmailRequired,
    emailInvalid: texts.validationEmailInvalid,
    passwordRequired: texts.validationPasswordRequired,
    passwordMin: texts.validationPasswordMin,
    passwordMax: texts.validationPasswordMax,
    passwordUppercase: texts.validationPasswordUppercase,
    passwordLowercase: texts.validationPasswordLowercase,
    passwordDigit: texts.validationPasswordDigit,
    passwordSpecialChar: texts.validationPasswordSpecialChar,
    phoneRequired: texts.validationPhoneRequired,
    phoneInvalid: texts.validationPhoneInvalid,
    countryCodeRequired: texts.validationCountryCodeRequired,
  };

  const form = Form.useForm<AuthSchema>({
    shouldUnregister: false,
    zodSchema: authSchema({
      mode,
      signingProcessMethod,
      loginMethod,
      messages: validationMessages,
    }),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      phone: '',
      password: '',
      countryCode: getDefaultCountryCode(i18n.language),
    },
  });

  const authFlowState = useAuthFlowState();
  const errorHandler = useAuthErrorHandler(
    loginMethod,
    t,
    form,
    authFlowState.setFlowState,
  );
  const { handleSubmit, handleVerify, handleResend, handleBack } =
    useAuthOperations({
      mode,
      loginMethod,
      signingProcessMethod,
      form,
      authFlowState,
      confirmationCode,
      errorHandler,
      t,
      onSubmit,
    });

  if (mode === AuthMode.logout) {
    return (
      <LoadingScreen theme={theme} title={texts.loggingOut ?? 'Logging out'} />
    );
  }

  let animatioViewKey: string;
  let content: React.ReactNode;

  if (confirmationCode.sentTo) {
    animatioViewKey = 'verification';

    const isLoading = verificationLoadingStates.includes(
      authFlowState.flowState,
    );

    const loadingText = getVerificationLoadingText(
      authFlowState.flowState,
      mode,
      texts,
    );

    content = (
      <VerificationCodeScreen
        contactValue={confirmationCode.sentTo}
        onBack={handleBack}
        onClose={onClose}
        onVerify={handleVerify}
        onResend={handleResend}
        texts={texts}
        theme={theme}
        title={title}
        loadingContent={
          isLoading ? (
            <LoadingScreen
              texts={texts}
              theme={theme}
              title={loadingText ?? ''}
            />
          ) : undefined
        }
      />
    );
  } else if (sendingCodeStates.includes(authFlowState.flowState)) {
    animatioViewKey = 'sending_code';
    content = (
      <LoadingScreen
        subtitle={
          texts.sendingVerificationCodeText ?? 'Sending verification code'
        }
        texts={texts}
        theme={theme}
        title={title}
      />
    );
  } else if (signingInStates.includes(authFlowState.flowState)) {
    animatioViewKey = 'signing_in';
    const signingText =
      mode === AuthMode.signUp
        ? (texts.signingUpText ?? 'Signing Up')
        : (texts.signingInText ?? 'Signing In');
    content = <LoadingScreen texts={texts} theme={theme} title={signingText} />;
  } else {
    animatioViewKey = 'form';
    content = (
      <section className={cn(theme.containerClassName)}>
        <AuthFormHeader
          onClose={onClose}
          title={title}
          brandLogo={brandLogo ?? logos?.header ?? logos?.brand}
          titleClassName={theme.headerTitleClassName ?? ''}
          closeButtonClassName={theme.closeButtonClassName ?? ''}
          closeAriaLabel={texts.closeButtonAriaLabel ?? ''}
        />

        <SocialLoginGrid
          items={socialLogins}
          buttonClassName={theme.socialButtonClassName ?? ''}
          onItemClick={callbacks?.onSocialClick}
        />

        <Form.Provider form={form} onSubmit={handleSubmit}>
          {slots?.aboveFields}

          <Fields
            signingProcessMethod={signingProcessMethod}
            loginMethod={loginMethod}
            labels={{
              email: texts.emailLabel ?? '',
              phone: texts.phoneLabel ?? '',
              password: texts.passwordLabel ?? '',
            }}
            placeholders={{
              email: texts.emailPlaceholder ?? '',
              phone: texts.phonePlaceholder ?? '',
              password: texts.passwordPlaceholder ?? '',
            }}
            ariaLabels={{
              submitEmail: texts.submitEmailAriaLabel ?? '',
              submitPhone: texts.submitPhoneAriaLabel ?? '',
            }}
            theme={{
              fieldLabelClassName: theme.fieldLabelClassName ?? '',
              fieldSeparatorClassName: theme.fieldSeparatorClassName ?? '',
            }}
          />

          {slots?.belowFields}

          {mode === AuthMode.signIn && (
            <Toggle
              options={[
                {
                  value: AuthSigningProcessMethod.password,
                  label: texts.signinPasswordLabel ?? '',
                  testId: 'account-auth-signing-method-password-button',
                },
                {
                  value: AuthSigningProcessMethod.otp,
                  label: texts.signinOtpLabel ?? '',
                  testId: 'account-auth-signing-method-otp-button',
                },
              ]}
              value={signingProcessMethod}
              onChange={value =>
                setSigningProcessMethod(value as AuthSigningProcessMethod)
              }
              size="sm"
              className={cn(theme.toggleClassName)}
              optionClassName={cn(theme.toggleOptionClassName)}
              activeOptionClassName={cn(theme.toggleActiveOptionClassName)}
              disableNativeActiveStyles
            />
          )}

          <Toggle
            options={[
              {
                value: AuthLoginMethod.email,
                label: texts.toggleEmailLabel ?? '',
                testId: 'account-auth-login-method-email-button',
              },
              {
                value: AuthLoginMethod.phone,
                label: texts.togglePhoneLabel ?? '',
                testId: 'account-auth-login-method-phone-button',
              },
            ]}
            value={loginMethod}
            onChange={value => setLoginMethod(value as AuthLoginMethod)}
            size="sm"
            className={cn(theme.toggleClassName)}
            optionClassName={cn(theme.toggleOptionClassName)}
            activeOptionClassName={cn(theme.toggleActiveOptionClassName)}
            disableNativeActiveStyles
          />

          <Form.Divider
            label={texts.dividerLabel ?? ''}
            containerClassName={theme.dividerContainerClassName ?? ''}
          />

          <WalletOptions
            options={walletOptions}
            containerClassName={theme.walletContainerClassName ?? ''}
            buttonClassName={theme.walletButtonClassName ?? ''}
            badgeContainerClassName={theme.walletBadgeContainerClassName ?? ''}
            labelClassName={theme.walletLabelClassName ?? ''}
            onItemClick={callbacks?.onWalletClick}
          />

          <LegalNotice
            prefix={texts.legalPrefix ?? ''}
            termsLabel={texts.termsLabel ?? ''}
            termsUrl={links.termsUrl ?? ''}
            andLabel={texts.andLabel ?? ''}
            privacyLabel={texts.privacyLabel ?? ''}
            privacyUrl={links.privacyUrl ?? ''}
            textClassName={theme.legalTextClassName ?? ''}
            linkClassName={theme.legalLinkClassName ?? ''}
          />

          {slots?.footer}
        </Form.Provider>
      </section>
    );
  }

  return (
    <div className="overflow-hidden">
      <SlideTransition viewKey={animatioViewKey}>{content}</SlideTransition>
    </div>
  );
};

export default AuthForm;
