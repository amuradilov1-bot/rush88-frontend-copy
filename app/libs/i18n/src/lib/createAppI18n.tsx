import { type i18n, type TFunction } from 'i18next';
import React from 'react';
import { loadShellLocale } from '@casino/locales';

import { getTranslation as baseGetTranslation } from './getTranslation';
import { TranslationsProvider as BaseTranslationsProvider } from './TranslationsProvider';
import { defaultNS, fallbackLng, languages } from './settings';
import baseInitTranslations from './i18n';

type AppI18nReturn = {
  getTranslation: (
    ns?: string[],
  ) => Promise<{ t: TFunction<string[]>; i18n: i18n; lng: string }>;
  TranslationsProvider: (props: {
    children: React.ReactNode;
    locale: string;
    namespaces?: string[];
  }) => Promise<React.JSX.Element>;
  initTranslations: (
    locale: string,
    ns?: string[],
    i18nInstance?: i18n,
  ) => Promise<{ i18n: i18n; t: TFunction<string[]>; lng: string }>;
};

type AppI18nConfig = {
  supportedLngs?: string[];
  loadLocale: (lang: string, ns: string) => Promise<unknown>;
  sharedNamespaces?: string[];
  namespaces?: string[];
  additionalBundles?: {
    [ns: string]: { [lang: string]: Record<string, unknown> };
  };
};

export function createAppI18n(config: AppI18nConfig): AppI18nReturn {
  const {
    supportedLngs = languages,
    loadLocale,
    sharedNamespaces = ['shell'],
    namespaces = [defaultNS],
    additionalBundles = {},
  } = config;

  const allNamespaces = [
    ...sharedNamespaces,
    ...namespaces,
    ...Object.keys(additionalBundles),
  ];

  const mergedLoadLocale = (lang: string, ns: string): Promise<unknown> => {
    if (sharedNamespaces.includes(ns)) {
      return loadShellLocale(lang);
    }
    if (ns in additionalBundles) {
      const bundle = additionalBundles[ns];
      return Promise.resolve(bundle[lang] ?? bundle[fallbackLng] ?? {});
    }
    return loadLocale(lang, ns);
  };

  async function initTranslations(
    locale: string,
    ns: string[] = allNamespaces,
    i18nInstance?: i18n,
  ) {
    return baseInitTranslations(
      locale,
      ns,
      i18nInstance,
      mergedLoadLocale,
      supportedLngs,
    );
  }

  const getTranslation = (ns?: string[]) =>
    baseGetTranslation(mergedLoadLocale, ns ?? allNamespaces);

  const TranslationsProvider = async ({
    children,
    locale,
    namespaces: ns,
  }: {
    children: React.ReactNode;
    locale: string;
    namespaces?: string[];
  }) => {
    const resolvedNs = ns ?? allNamespaces;
    const { i18n } = await initTranslations(locale, resolvedNs);

    const resources: Record<string, Record<string, unknown>> = {};
    for (const namespace of resolvedNs) {
      const bundle = i18n.getResourceBundle(locale, namespace);
      if (bundle) {
        resources[locale] ??= {};
        resources[locale][namespace] = bundle;
      }
    }

    return (
      <BaseTranslationsProvider
        locale={locale}
        namespaces={resolvedNs}
        resources={resources}
      >
        {children}
      </BaseTranslationsProvider>
    );
  };

  return { getTranslation, TranslationsProvider, initTranslations };
}
