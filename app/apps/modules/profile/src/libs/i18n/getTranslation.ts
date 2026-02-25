'use server';

import type { CustomTypeOptions } from 'i18next';
import { headers } from 'next/headers';

import initTranslations from './i18n';
import { defaultNS, headerName } from './settings';

type Namespace = keyof CustomTypeOptions['resources'];

export const getTranslation = async (
  ns: Namespace[] = [defaultNS as Namespace],
) => {
  const headerList = await headers();
  const lng = headerList.get(headerName) ?? 'en';
  const { i18n } = await initTranslations(lng, ns as string[]);

  return {
    t: i18n.getFixedT(lng, ns),
    i18n,
    lng: i18n.resolvedLanguage ?? 'en',
  };
};
