'use server';
import { headers } from 'next/headers';
import initTranslations from './i18n';
import { defaultNS, fallbackLng, headerName } from './settings';

export async function getTranslation(
  loadLocale: (language: string, namespace: string) => Promise<unknown>,
  ns: string[] = [defaultNS],
) {
  const headerList = await headers();
  const lng = headerList.get(headerName) ?? fallbackLng;
  const { i18n } = await initTranslations(lng, ns, undefined, loadLocale);
  return {
    t: i18n.getFixedT(lng, ns),
    i18n,
    lng: i18n.resolvedLanguage ?? fallbackLng,
  };
}
