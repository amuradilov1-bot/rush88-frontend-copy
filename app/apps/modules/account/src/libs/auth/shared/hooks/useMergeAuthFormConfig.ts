'use client';

import { useMemo } from 'react';

import { AuthFormConfig } from '../../client/components/AuthForm/types';
import { useDefaultAuthConfig } from './useDefaultAuthConfig';

export const useMergeAuthFormConfig = (
  overrides?: Partial<AuthFormConfig>,
): AuthFormConfig => {
  const defaultConfig = useDefaultAuthConfig();

  return useMemo(
    () => ({
      ...defaultConfig,
      ...overrides,
      socialLogins: overrides?.socialLogins ?? defaultConfig.socialLogins,
      walletOptions: overrides?.walletOptions ?? defaultConfig.walletOptions,
      logos: {
        ...defaultConfig.logos,
        ...overrides?.logos,
      },
      slots: {
        ...defaultConfig.slots,
        ...overrides?.slots,
      },
      callbacks: {
        ...defaultConfig.callbacks,
        ...overrides?.callbacks,
      },
      texts: {
        ...defaultConfig.texts,
        ...overrides?.texts,
      },
      links: {
        ...defaultConfig.links,
        ...overrides?.links,
      },
      theme: {
        ...defaultConfig.theme,
        ...overrides?.theme,
      },
    }),
    [defaultConfig, overrides],
  );
};
