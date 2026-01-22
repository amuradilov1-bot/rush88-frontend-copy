import { AuthFormConfig } from '../../client/components/AuthForm/types';
import { socialLogins } from './socialLogins';
import { walletOptions } from './walletOptions';

export const defaultAuthFormConfig: AuthFormConfig = {
  title: 'Sign Up',
  brandLogo: '',
  logos: {},
  slots: {},
  callbacks: {},
  socialLogins,
  walletOptions,
  texts: {
    emailLabel: 'E-Mail',
    phoneLabel: 'Phone number',
    passwordLabel: 'Password',
    emailPlaceholder: 'Email address',
    phonePlaceholder: 'Phone number',
    passwordPlaceholder: 'Password',
    signinPasswordLabel: 'Password',
    signinOtpLabel: 'OTP',
    toggleEmailLabel: 'Email',
    togglePhoneLabel: 'Phone',
    dividerLabel: 'OR',
    legalPrefix: 'By connecting, you agree to the',
    termsLabel: 'Terms & Conditions',
    andLabel: '&',
    privacyLabel: 'Privacy Policy',
    closeButtonAriaLabel: 'Close',
    submitEmailAriaLabel: 'Submit email',
    submitPhoneAriaLabel: 'Submit phone number',
    socialLoginAriaLabelTemplate: label => `Continue with ${label}`,
    walletAriaLabelTemplate: label => `Continue with ${label}`,
    validationEmailRequired: 'Email address is required',
    validationEmailInvalid: 'Enter a valid email address',
    validationPasswordRequired: 'Password is required',
    validationPasswordMin: 'Use at least 8 characters',
  },
  links: {
    termsUrl: '#',
    privacyUrl: '#',
  },
  theme: {
    containerClassName:
      'bg-gradient-form-100 flex w-full max-w-[505px] flex-col gap-7.5 rounded-xl px-4 py-3 sm:px-8 sm:py-6',
    headerTitleClassName:
      'text-brand-text-100 text-sm font-semibold sm:text-xl',
    closeButtonClassName: 'bg-black-700 h-6 w-6 rounded-sm sm:h-10 sm:w-10',
    socialButtonClassName:
      'border-brand-border-100 flex h-11 w-11 items-center justify-center rounded-sm border shadow-[0_0_0_1px_rgba(0,255,255,0.12)] sm:h-17.5 sm:w-17.5',
    walletContainerClassName: 'bg-black-700 flex flex-col gap-1 rounded-sm p-2',
    walletButtonClassName:
      'flex w-full items-center gap-2 rounded-md text-left',
    walletBadgeContainerClassName:
      'bg-gradient-form-200 flex h-[33px] w-[33px] items-center justify-center rounded-[6px]',
    walletLabelClassName: 'text-secondary text-sm font-medium',
    dividerTextClassName: 'text-secondary -mt-2 text-xs mx-2',
    dividerLineLeftClassName:
      'bg-gradient-form-divider-200 mt-2 mb-4 block h-0.5 w-full rounded-full',
    dividerLineRightClassName:
      'bg-gradient-form-divider-300 mt-2 mb-4 block h-0.5 w-full rounded-full',
    dividerContainerClassName: 'mt-4 mb-3.5 sm:my-7.5',
    legalTextClassName:
      'text-decoration-style mx-auto mt-1.5 max-w-[270px] text-center text-sm font-medium text-white decoration-auto underline-offset-auto sm:mt-7.5',
    legalLinkClassName: 'text-primary-400 underline',
    fieldLabelClassName: 'text-[15px] font-semibold text-white',
    fieldSeparatorClassName:
      'bg-gradient-form-divider-100 mt-2 mb-4 block h-0.5 w-full rounded-full opacity-50',
    errorBannerClassName:
      'bg-danger-500 text-neutral-0 w-full rounded-b-sm px-2 py-1 text-center text-xs font-semibold sm:text-base',
    suffixButtonClassName:
      'h-full w-[50px] rounded-l-none bg-[#233D68] px-0 py-0',
    toggleClassName: 'bg-black-700 mt-4 h-7.5 w-full rounded-md sm:h-10',
    toggleOptionClassName:
      'text-brand-text-100 text-xs sm:text-[15px] w-full cursor-pointer h-full flex items-center justify-center border-none outline-none',
    toggleActiveOptionClassName: 'text-white bg-dfb',
  },
};
