'use client';

import { createInstance, i18n } from 'i18next';
import { useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';

import initTranslations from '../i18n';

export const TranslationsProvider = ({
  children,
  locale,
  namespaces,
}: {
  children: React.ReactNode;
  locale: string;
  namespaces: string[];
}) => {
  const [i18nRef, setI18nRef] = useState<i18n | null>(null);

  useEffect(() => {
    const instance = createInstance();
    initTranslations(locale, namespaces, instance).then(() => {
      setI18nRef(instance);
    });
  }, [locale, namespaces]);

  if (!i18nRef) {
    return null;
  }

  return <I18nextProvider i18n={i18nRef}>{children}</I18nextProvider>;
};
