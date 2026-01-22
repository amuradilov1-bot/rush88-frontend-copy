'use client';

import { Form, Toggle, cn } from '@rush88/ui';

import { AuthFormHeader } from './AuthFormHeader';
import { Fields } from './Fields';
import { LegalNotice } from './LegalNotice';
import { SocialLoginGrid } from './SocialLoginGrid';
import { WalletOptions } from './WalletOptions';
import { AuthFormConfig } from './types';
import { mergeAuthFormConfig } from './utils/mergeAuthFromConfig';
import { authSchema, AuthSchema } from '../../../shared/schemas/auth.schema';
import { useState } from 'react';
import {
  AuthLoginMethod,
  AuthMode,
  AuthSigningProcessMethod,
} from '../../../shared/types';

export type AuthFormProps = {
  mode?: AuthMode;
  brandConfig?: Partial<AuthFormConfig>;
  onSubmit?: (values: AuthSchema) => void | Promise<void>;
  onClose?: () => void;
};

export const AuthForm = ({
  onSubmit,
  onClose,
  mode = AuthMode.signUp,
  brandConfig,
}: AuthFormProps) => {
  const config = mergeAuthFormConfig(brandConfig);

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

  const validationMessages = {
    emailRequired: texts.validationEmailRequired,
    emailInvalid: texts.validationEmailInvalid,
    passwordRequired: texts.validationPasswordRequired,
    passwordMin: texts.validationPasswordMin,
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
    },
  });

  const { formState, watch } = form;

  const emailValue = watch('email') ?? '';
  const passwordValue = watch('password') ?? '';

  const emailError =
    loginMethod === AuthLoginMethod.email
      ? formState.errors.email?.message
      : undefined;
  const passwordError =
    signingProcessMethod === AuthSigningProcessMethod.password
      ? formState.errors.password?.message
      : undefined;

  const handleSubmit = async (values: AuthSchema) => {
    await onSubmit?.(values);
  };

  return (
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
        ariaLabelTemplate={
          texts.socialLoginAriaLabelTemplate ??
          ((label: string) => `Continue with ${label}`)
        }
        onItemClick={callbacks?.onSocialClick}
      />

      <Form.Provider form={form} onSubmit={handleSubmit}>
        {slots?.aboveFields}

        <Fields
          signingProcessMethod={signingProcessMethod}
          loginMethod={loginMethod}
          emailValue={emailValue}
          passwordValue={passwordValue}
          emailError={emailError}
          passwordError={passwordError}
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
            suffixButtonClassName: theme.suffixButtonClassName ?? '',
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
          ariaLabelTemplate={
            texts.walletAriaLabelTemplate ??
            ((label: string) => `Continue with ${label}`)
          }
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
};

export default AuthForm;
