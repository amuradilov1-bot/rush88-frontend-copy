import { defaultAuthFormConfig } from '../../../../shared/utils/defaultAuthConfig';
import { AuthFormConfig } from '../types';

export const mergeAuthFormConfig = (
  overrides?: Partial<AuthFormConfig>,
): AuthFormConfig => ({
  ...defaultAuthFormConfig,
  ...overrides,
  socialLogins: overrides?.socialLogins ?? defaultAuthFormConfig.socialLogins,
  walletOptions:
    overrides?.walletOptions ?? defaultAuthFormConfig.walletOptions,
  logos: {
    ...defaultAuthFormConfig.logos,
    ...overrides?.logos,
  },
  slots: {
    ...defaultAuthFormConfig.slots,
    ...overrides?.slots,
  },
  callbacks: {
    ...defaultAuthFormConfig.callbacks,
    ...overrides?.callbacks,
  },
  texts: {
    ...defaultAuthFormConfig.texts,
    ...overrides?.texts,
  },
  links: {
    ...defaultAuthFormConfig.links,
    ...overrides?.links,
  },
  theme: {
    ...defaultAuthFormConfig.theme,
    ...overrides?.theme,
  },
});
