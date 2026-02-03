'use client';

import { Form, Toggle, cn } from '@rush88/ui';
import { getDefaultCountryCode } from '@rush88/utils';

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
} from '../../../shared/hooks';
import { authSchema, AuthSchema } from '../../../shared/schemas/auth.schema';
import { useState } from 'react';
import {
  AuthFormValidationMessages,
  AuthLoginMethod,
  AuthMode,
  AuthSigningProcessMethod,
} from '../../../shared/types';
import { AUTH_ROUTES } from '../../../../common/shared/routes';
import { SlideTransition } from '../SlideTransition';

const FlowState = {
  form: 'form',
  sending_code: 'sending_code',
  signing_in: 'signing_in',
};

type FlowState = (typeof FlowState)[keyof typeof FlowState];

const mockSendCode = () => new Promise<void>(r => setTimeout(r, 2000));
const mockVerifyAndAuth = () => new Promise<void>(r => setTimeout(r, 2000));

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
  onResend,
  mode = AuthMode.signUp,
  brandConfig,
}: AuthFormProps) => {
  const config = useMergeAuthFormConfig(brandConfig);
  const {
    confirmationCodeSentTo,
    setConfirmationCodeSentTo,
    clearConfirmationCodeSentTo,
  } = useConfirmationCodeSentTo();

  const [flowState, setFlowState] = useState<FlowState>(FlowState.form);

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
    phoneRequired: texts.validationPhoneRequired,
    phoneInvalid: texts.validationPhoneInvalid,
    countryCodeRequired: texts.validationCountryCodeRequired,
  };

  const [signingProcessMethod, setSigningProcessMethod] =
    useState<AuthSigningProcessMethod>(AuthSigningProcessMethod.password);
  const [loginMethod, setLoginMethod] = useState<AuthLoginMethod>(
    AuthLoginMethod.email,
  );

  const form = Form.useForm<AuthSchema>({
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
      countryCode: getDefaultCountryCode(),
    },
  });

  const redirectToMainApp = () => {
    // TODO: replace with actual app URL that renders the account app
    window.location.href = process.env.RUSH88_APP_URL || '/';
  };

  const handleSubmit = async (values: AuthSchema) => {
    const isSignInWithPassword =
      mode === AuthMode.signIn &&
      signingProcessMethod === AuthSigningProcessMethod.password;

    if (isSignInWithPassword) {
      setFlowState(FlowState.signing_in);
      await mockVerifyAndAuth();
      await onSubmit?.(values);
      redirectToMainApp();
    } else {
      const value =
        loginMethod === AuthLoginMethod.phone ? values.phone : values.email;
      setFlowState(FlowState.sending_code);
      setConfirmationCodeSentTo(value);
      await mockSendCode();
      setFlowState(FlowState.form);
    }
  };

  const handleBack = () => {
    clearConfirmationCodeSentTo(
      mode === AuthMode.signIn ? AUTH_ROUTES.LOGIN : AUTH_ROUTES.REGISTER,
    );
    setFlowState(FlowState.form);
  };

  const handleVerify = async (code: string) => {
    if (form.getValues()) {
      setFlowState(FlowState.signing_in);
      await mockVerifyAndAuth();
      await onSubmit?.({ ...form.getValues(), verificationCode: code });
      redirectToMainApp();
    }
  };

  let animatioViewKey: string;
  let content: React.ReactNode;

  if (flowState === FlowState.sending_code) {
    animatioViewKey = 'sending_code';
    content = (
      <LoadingScreen
        subtitle={
          texts.sendingVerificationCodeText ?? 'Sending verification code'
        }
        onBack={handleBack}
        onClose={onClose}
        texts={texts}
        theme={theme}
        title={title}
      />
    );
  } else if (flowState === FlowState.signing_in) {
    animatioViewKey = 'signing_in';
    const signingText =
      mode === AuthMode.signUp
        ? (texts.signingUpText ?? 'Signing Up')
        : (texts.signingInText ?? 'Signing In');
    content = (
      <LoadingScreen
        onBack={handleBack}
        onClose={onClose}
        texts={texts}
        theme={theme}
        title={signingText}
      />
    );
  } else if (confirmationCodeSentTo && form.getValues()) {
    animatioViewKey = 'verification';
    content = (
      <VerificationCodeScreen
        contactValue={confirmationCodeSentTo}
        onBack={handleBack}
        onClose={onClose}
        onVerify={handleVerify}
        onResend={onResend}
        texts={texts}
        theme={theme}
        title={title}
      />
    );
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
                },
                {
                  value: AuthSigningProcessMethod.otp,
                  label: texts.signinOtpLabel ?? '',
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
              },
              {
                value: AuthLoginMethod.phone,
                label: texts.togglePhoneLabel ?? '',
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
