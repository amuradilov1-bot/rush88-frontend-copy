import { ReactNode } from 'react';

export type RenderBadgeOptions = {
  width?: number;
  height?: number;
  className?: string;
};

export type ProviderBadge = ReactNode;

export type SocialLogin = {
  label: string;
  badge: ProviderBadge;
};

export type WalletOption = {
  label: string;
  badge: ProviderBadge;
};

export type AuthFormTexts = {
  emailLabel: string;
  phoneLabel: string;
  passwordLabel: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  passwordPlaceholder: string;
  signinPasswordLabel: string;
  signinOtpLabel: string;
  toggleEmailLabel: string;
  togglePhoneLabel: string;
  dividerLabel: string;
  legalPrefix: string;
  termsLabel: string;
  andLabel: string;
  privacyLabel: string;
  closeButtonAriaLabel: string;
  submitEmailAriaLabel: string;
  submitPhoneAriaLabel: string;
  socialLoginAriaLabelTemplate: (label: string) => string;
  walletAriaLabelTemplate: (label: string) => string;
  validationEmailRequired: string;
  validationEmailInvalid: string;
  validationPasswordRequired: string;
  validationPasswordMin: string;
};

export type AuthFormLinks = {
  termsUrl: string;
  privacyUrl: string;
};

export type AuthFormTheme = {
  containerClassName: string;
  headerTitleClassName: string;
  closeButtonClassName: string;
  socialButtonClassName: string;
  walletContainerClassName: string;
  walletButtonClassName: string;
  walletBadgeContainerClassName: string;
  walletLabelClassName: string;
  dividerTextClassName: string;
  dividerLineLeftClassName: string;
  dividerLineRightClassName: string;
  dividerContainerClassName: string;
  legalTextClassName: string;
  legalLinkClassName: string;
  fieldLabelClassName: string;
  fieldSeparatorClassName: string;
  errorBannerClassName: string;
  suffixButtonClassName: string;
  toggleClassName: string;
  toggleOptionClassName: string;
  toggleActiveOptionClassName: string;
};

export type AuthFormLogos = {
  brand?: ReactNode;
  header?: ReactNode;
};

export type AuthFormSlots = {
  aboveFields?: ReactNode;
  belowFields?: ReactNode;
  footer?: ReactNode;
};

export type AuthFormCallbacks = {
  onSocialClick?: (provider: SocialLogin) => void;
  onWalletClick?: (wallet: WalletOption) => void;
};

export type AuthFormConfig = {
  title?: string;
  brandLogo?: ReactNode;
  logos?: AuthFormLogos;
  slots?: AuthFormSlots;
  callbacks?: AuthFormCallbacks;
  socialLogins?: SocialLogin[];
  walletOptions?: WalletOption[];
  texts?: Partial<AuthFormTexts>;
  links?: Partial<AuthFormLinks>;
  theme?: Partial<AuthFormTheme>;
};
