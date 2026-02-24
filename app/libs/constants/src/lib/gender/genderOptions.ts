import type { TFunction } from 'i18next';

const getGenderOptions = (t: TFunction<string>) => [
  { label: t('male'), value: 'male' },
  { label: t('female'), value: 'female' },
];

export { getGenderOptions };
