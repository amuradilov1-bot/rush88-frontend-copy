import { createInstance, type i18n } from 'i18next';
import { initReactI18next } from 'react-i18next/initReactI18next';
import resourcesToBackend from 'i18next-resources-to-backend';
import { defaultNS, fallbackLng, languages } from './settings';
import { isServer } from '@rush88/utils';

const runsOnServerSide = isServer();

export default async function initTranslations(
  locale: string,
  namespaces = [defaultNS],
  i18nInstance?: i18n,
  loadLocale?: (language: string, namespace: string) => Promise<unknown>,
  supportedLngs?: string[],
) {
  if (!loadLocale) throw new Error('initTranslations: loadLocale required');
  const instance = i18nInstance ?? createInstance();
  await instance
    .use(initReactI18next)
    .use(resourcesToBackend(loadLocale))
    .init({
      debug: false,
      supportedLngs: supportedLngs ?? languages,
      lng: locale,
      fallbackLng,
      fallbackNS: defaultNS,
      defaultNS,
      ns: namespaces,
      detection: {
        order: ['path', 'htmlTag', 'cookie', 'navigator'],
      },
      preload: runsOnServerSide ? [locale] : [],
      showSupportNotice: false,
    });
  return { i18n: instance, t: instance.t, lng: locale };
}
