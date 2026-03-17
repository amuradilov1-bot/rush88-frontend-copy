import { createAppI18n } from '@casino/i18n';

export const { getTranslation, TranslationsProvider, initTranslations } =
  createAppI18n({
    loadLocale: (lang, ns) => import(`../locales/${lang}/${ns}.json`),
    namespaces: ['shell', 'common', 'coolOff', 'info', 'wallet'],
  });
