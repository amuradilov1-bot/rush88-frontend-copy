import React from 'react';
import ReactCountryFlag from 'react-country-flag';

export type Language = {
  code: string;
  label: string;
  countryCode: string;
};

const createFlag = (countryCode: string, label: string) => (
  <ReactCountryFlag
    countryCode={countryCode}
    svg
    className="rounded-md"
    title={`${label} flag`}
  />
);

export const LANGUAGES: Language[] = [
  { code: 'en', label: 'English', countryCode: 'US' },
  { code: 'es', label: 'Spanish', countryCode: 'ES' },
  { code: 'tr', label: 'Türkçe', countryCode: 'TR' },
  { code: 'ru', label: 'Russian', countryCode: 'RU' },
  { code: 'de', label: 'Deutsch', countryCode: 'DE' },
  { code: 'fil', label: 'Filipino', countryCode: 'PH' },
  { code: 'fr', label: 'Français', countryCode: 'FR' },
  { code: 'hi', label: 'India', countryCode: 'IN' },
  { code: 'it', label: 'Italian', countryCode: 'IT' },
  { code: 'ig', label: 'Nigeria', countryCode: 'NG' },
  { code: 'no', label: 'Norway', countryCode: 'NO' },
  { code: 'ur', label: 'Pakistan', countryCode: 'PK' },
  { code: 'pl', label: 'Polski', countryCode: 'PL' },
  { code: 'pt', label: 'Português', countryCode: 'PT' },
  { code: 'fi', label: 'Suomen', countryCode: 'FI' },
  { code: 'ar', label: 'العربية', countryCode: 'SA' },
  { code: 'zh', label: '中文', countryCode: 'CN' },
  { code: 'jp', label: '日本語', countryCode: 'JP' },
  { code: 'th', label: 'ประเทศไทย', countryCode: 'TH' },
  { code: 'vi', label: 'ภาษาเวียดนาม', countryCode: 'VN' },
];

export const getLanguageByCode = (code: string): Language | undefined => {
  return LANGUAGES.find(language => language.code === code);
};

export const getLanguageCodes = (): string[] => {
  return LANGUAGES.map(language => language.code);
};

export const getLanguageFlag = (language: Language): React.ReactElement => {
  return createFlag(language.countryCode, language.label);
};
