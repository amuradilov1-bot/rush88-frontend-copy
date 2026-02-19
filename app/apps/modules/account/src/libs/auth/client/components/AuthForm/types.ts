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
  ariaLabel: string;
};

export type WalletOption = {
  label: string;
  badge: ProviderBadge;
  ariaLabel: string;
};

export type VerificationCodeTexts = {
  verificationTitle: string;
  verificationInstruction: string;
  verifyButton: string;
  resendCountdown: (seconds: number) => string;
  resendLink: string;
  backAriaLabel: string;
  validationCodeRequired: string;
  validationCodeInvalid: string;
};

export type AuthFormTexts = {
  loggingOut: string;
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
  validationEmailRequired: string;
  validationEmailInvalid: string;
  validationPasswordRequired: string;
  validationPasswordMin: string;
  validationPasswordMax: string;
  validationPasswordUppercase: string;
  validationPasswordLowercase: string;
  validationPasswordDigit: string;
  validationPasswordSpecialChar: string;
  validationPhoneRequired: string;
  validationPhoneInvalid: string;
  validationCountryCodeRequired: string;
  sendingVerificationCodeText: string;
  signingUpText: string;
  signingInText: string;
} & VerificationCodeTexts;

export type AuthFormLinks = {
  termsUrl: string;
  privacyUrl: string;
};

export type VerificationCodeTheme = {
  verificationContainerClassName: string;
  verificationInstructionClassName: string;
  verificationContactClassName: string;
  verificationButtonClassName: string;
  verificationResendClassName: string;
  verificationBackButtonClassName: string;
  verificationHeaderClassName: string;
  verificationTitleClassName: string;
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
  toggleClassName: string;
  toggleOptionClassName: string;
  toggleActiveOptionClassName: string;
} & VerificationCodeTheme;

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
