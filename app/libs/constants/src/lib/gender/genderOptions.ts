import type { TFunction } from 'i18next';

/** API requires upper case values */
const getGenderOptions = (t: TFunction<string>) => [
  { label: t('male'), value: 'Male' },
  { label: t('female'), value: 'Female' },
  { label: t('other'), value: 'Other' },
];

export { getGenderOptions };
