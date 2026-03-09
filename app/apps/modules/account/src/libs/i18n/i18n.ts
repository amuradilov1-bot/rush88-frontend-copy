import { createInstance } from 'i18next';
import resourcesToBackend from 'i18next-resources-to-backend';
import { initReactI18next } from 'react-i18next/initReactI18next';
import { isServer } from '@rush88/utils';
import { errorsEn, errorsNl, ERROR_NAMESPACE } from '@rush88/error-handling';

import { defaultNS, languages } from './settings';

const runsOnServerSide = isServer();

// TODO: unify the settings per app, no we do copy paste per account, rush88 etc. let's unify the settings in some shared package

export default async function initTranslations(
  locale: string,
  namespaces = [defaultNS],
  i18nInstance = createInstance(),
) {
  i18nInstance = i18nInstance || createInstance();

  await i18nInstance
    .use(initReactI18next)
    .use(
      resourcesToBackend(
        (language: string, namespace: string) =>
          import(`../locales/${language}/${namespace}.json`),
      ),
    )
    .init({
      debug: false,
      supportedLngs: languages,
      fallbackLng: undefined,
      lng: locale,
      fallbackNS: [defaultNS, ERROR_NAMESPACE],
      defaultNS,
      ns: namespaces,
      detection: {
        order: ['path', 'htmlTag', 'cookie', 'navigator'],
      },
      preload: runsOnServerSide ? [locale] : [],
      showSupportNotice: false,
    });

  i18nInstance.addResourceBundle('en', ERROR_NAMESPACE, errorsEn, true, true);
  i18nInstance.addResourceBundle('nl', ERROR_NAMESPACE, errorsNl, true, true);

  return {
    i18n: i18nInstance,
    resources: { [locale]: i18nInstance.services.resourceStore.data[locale] },
    t: i18nInstance.t,
    lng: locale,
  };
}
