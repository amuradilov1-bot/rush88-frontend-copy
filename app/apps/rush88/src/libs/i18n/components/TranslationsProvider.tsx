'use client';

import { createInstance, i18n } from 'i18next';
import { useEffect, useRef, useState } from 'react';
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
  const i18nRef = useRef<i18n | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const instance = createInstance();
    initTranslations(locale, namespaces, instance).then(() => {
      i18nRef.current = instance;
      setIsInitialized(true);
    });
  }, [locale, namespaces]);

  if (!isInitialized || !i18nRef.current) {
    return null;
  }

  return <I18nextProvider i18n={i18nRef.current}>{children}</I18nextProvider>;
};
