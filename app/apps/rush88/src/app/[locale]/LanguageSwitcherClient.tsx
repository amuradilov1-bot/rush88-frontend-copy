'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@rush88/ui';

export default function LanguageSwitcherClient({ locale }: { locale: string }) {
  const [value, setValue] = useState(locale);
  const { i18n } = useTranslation();

  useEffect(() => {
    setValue(locale);
  }, [locale]);

  return (
    <LanguageSwitcher
      value={value}
      cookieName="NEXT_LOCALE"
      onChange={(code: string) => {
        setValue(code);
        i18n.changeLanguage(code);
      }}
    />
  );
}
