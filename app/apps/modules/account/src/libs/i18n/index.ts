import { createAppI18n } from '@casino/i18n';
import { errorsEn, errorsNl } from '@casino/error-handling';

export const { getTranslation, TranslationsProvider, initTranslations } =
  createAppI18n({
    loadLocale: (lang, ns) => import(`../locales/${lang}/${ns}.json`),
    additionalBundles: {
      errors: {
        en: errorsEn,
        nl: errorsNl,
      },
    },
  });
