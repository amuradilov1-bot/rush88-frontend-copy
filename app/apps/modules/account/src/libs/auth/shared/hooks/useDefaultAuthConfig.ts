'use client';

import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { AuthFormConfig } from '../../client/components/AuthForm/types';
import {
  createSocialLogins,
  SocialLabels,
  SocialAriaLabels,
} from '../utils/socialLogins';
import {
  createWalletOptions,
  WalletLabels,
  WalletAriaLabels,
} from '../utils/walletOptions';
import { defaultAuthFormConfig } from '../utils/defaultAuthConfig';

export const useDefaultAuthConfig = (): AuthFormConfig => {
  const { t } = useTranslation(['common']);

  return useMemo(() => {
    const socialLabels: SocialLabels = {
      google: t('account.social.google'),
      discord: t('account.social.discord'),
      telegram: t('account.social.telegram'),
      twitch: t('account.social.twitch'),
      steam: t('account.social.steam'),
      apple: t('account.social.apple'),
      snapchat: t('account.social.snapchat'),
      instagram: t('account.social.instagram'),
      x: t('account.social.x'),
      facebook: t('account.social.facebook'),
    };

    const socialAriaLabels: SocialAriaLabels = {
      google: t('account.form.aria.continueWith', {
        label: socialLabels.google,
      }),
      discord: t('account.form.aria.continueWith', {
        label: socialLabels.discord,
      }),
      telegram: t('account.form.aria.continueWith', {
        label: socialLabels.telegram,
      }),
      twitch: t('account.form.aria.continueWith', {
        label: socialLabels.twitch,
      }),
      steam: t('account.form.aria.continueWith', {
        label: socialLabels.steam,
      }),
      apple: t('account.form.aria.continueWith', {
        label: socialLabels.apple,
      }),
      snapchat: t('account.form.aria.continueWith', {
        label: socialLabels.snapchat,
      }),
      instagram: t('account.form.aria.continueWith', {
        label: socialLabels.instagram,
      }),
      x: t('account.form.aria.continueWith', {
        label: socialLabels.x,
      }),
      facebook: t('account.form.aria.continueWith', {
        label: socialLabels.facebook,
      }),
    };

    const walletLabels: WalletLabels = {
      metamask: t('account.wallet.metamask'),
      trustWallet: t('account.wallet.trustWallet'),
      coinbase: t('account.wallet.coinbase'),
      allWallet: t('account.wallet.allWallet'),
    };

    const walletAriaLabels: WalletAriaLabels = {
      metamask: t('account.form.aria.continueWith', {
        label: walletLabels.metamask,
      }),
      trustWallet: t('account.form.aria.continueWith', {
        label: walletLabels.trustWallet,
      }),
      coinbase: t('account.form.aria.continueWith', {
        label: walletLabels.coinbase,
      }),
      allWallet: t('account.form.aria.continueWith', {
        label: walletLabels.allWallet,
      }),
    };

    return {
      ...defaultAuthFormConfig,
      socialLogins: createSocialLogins(socialLabels, socialAriaLabels),
      walletOptions: createWalletOptions(walletLabels, walletAriaLabels),
      texts: {
        loggingOut: t('account.loading.loggingOut'),
        emailLabel: t('account.form.labels.email'),
        phoneLabel: t('account.form.labels.phone'),
        passwordLabel: t('account.form.labels.password'),
        emailPlaceholder: t('account.form.placeholders.email'),
        phonePlaceholder: t('account.form.placeholders.phone'),
        passwordPlaceholder: t('account.form.placeholders.password'),
        signinPasswordLabel: t('account.form.toggle.password'),
        signinOtpLabel: t('account.form.toggle.otp'),
        toggleEmailLabel: t('account.form.toggle.email'),
        togglePhoneLabel: t('account.form.toggle.phone'),
        dividerLabel: t('account.form.divider'),
        legalPrefix: t('account.legal.prefix'),
        termsLabel: t('account.legal.terms'),
        andLabel: t('account.legal.and'),
        privacyLabel: t('account.legal.privacy'),
        closeButtonAriaLabel: t('account.form.aria.close'),
        submitEmailAriaLabel: t('account.form.aria.submitEmail'),
        submitPhoneAriaLabel: t('account.form.aria.submitPhone'),
        validationEmailRequired: t('account.validation.emailRequired'),
        validationEmailInvalid: t('account.validation.emailInvalid'),
        validationPasswordRequired: t('account.validation.passwordRequired'),
        validationPasswordMin: t('account.validation.passwordMin'),
        validationPhoneRequired: t('account.validation.phoneRequired'),
        validationPhoneInvalid: t('account.validation.phoneInvalid'),
        validationCountryCodeRequired: t(
          'account.validation.countryCodeRequired',
        ),
        verificationTitle: t('account.verification.title'),
        verificationInstruction: t('account.verification.instruction'),
        verifyButton: t('account.verification.button'),
        resendCountdown: (seconds: number) =>
          t('account.verification.resendCountdown', { seconds }),
        resendLink: t('account.verification.resendLink'),
        backAriaLabel: t('account.verification.backAria'),
        validationCodeRequired: t('account.validation.codeRequired'),
        validationCodeInvalid: t('account.validation.codeInvalid'),
        sendingVerificationCodeText: t('account.loading.sendingCode'),
        signingUpText: t('account.loading.signingUp'),
        signingInText: t('account.loading.signingIn'),
      },
    };
  }, [t]);
};
