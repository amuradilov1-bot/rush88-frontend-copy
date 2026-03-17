export const getDefaultCountryCode = (locale?: string): string => {
  const source =
    locale ??
    (typeof navigator !== 'undefined' ? navigator.language : undefined) ??
    'en';
  const parts = source.split('-');
  return parts[0].toUpperCase();
};
