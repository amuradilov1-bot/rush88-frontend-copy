'use client';

import { createInstance, type Resource } from 'i18next';
import { useMemo, type ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { initReactI18next } from 'react-i18next/initReactI18next';
import { defaultNS } from './settings';

export function TranslationsProvider({
  children,
  locale,
  namespaces,
  resources,
}: {
  children: ReactNode;
  locale: string;
  namespaces: string[];
  resources: Record<string, Record<string, unknown>>;
}) {
  const instance = useMemo(() => {
    const i18n = createInstance();
    i18n.use(initReactI18next).init({
      lng: locale,
      ns: namespaces,
      defaultNS: namespaces[0] ?? defaultNS,
      resources: resources as Resource,
      interpolation: { escapeValue: false },
      showSupportNotice: false,
    });
    return i18n;
  }, [locale, namespaces, resources]);

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
