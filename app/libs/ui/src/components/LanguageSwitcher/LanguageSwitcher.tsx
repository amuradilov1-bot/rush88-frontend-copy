'use client';

import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { ChangeEvent } from 'react';

// Import i18nConfig from your app's language config
export type LanguageSwitcherProps = {
  i18nConfig: {
    locales: readonly string[];
    defaultLocale: string;
    prefixDefault: boolean;
  };
};

export default function LanguageSwitcher({
  i18nConfig,
}: LanguageSwitcherProps) {
  const { i18n, ready } = useTranslation();
  const router = useRouter();
  const currentPathname = usePathname();

  // Get current locale from URL if i18n is not ready
  const getCurrentLocale = () => {
    if (ready && i18n.language) {
      return i18n.language;
    }
    // Fallback: extract from pathname
    const segments = currentPathname?.split('/') || [];
    return segments[1] || i18nConfig.defaultLocale;
  };

  const currentLocale = getCurrentLocale();

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value;

    if (newLocale === currentLocale) return;

    // set cookie for next-i18n-router
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${date.toUTCString()};path=/`;

    // redirect to the new locale path
    if (!currentPathname) return;

    if (
      currentLocale === i18nConfig.defaultLocale &&
      !i18nConfig.prefixDefault
    ) {
      router.push('/' + newLocale + currentPathname);
    } else {
      router.push(
        currentPathname.replace(`/${currentLocale}`, `/${newLocale}`),
      );
    }

    router.refresh();
  };

  if (!currentPathname) {
    return null;
  }

  return (
    <select
      onChange={handleChange}
      value={currentLocale}
      className="rounded-md border px-3 py-2"
    >
      {i18nConfig.locales.map(locale => (
        <option key={locale} value={locale}>
          {locale.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
