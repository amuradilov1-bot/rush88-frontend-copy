export const getDefaultCountryCode = (): string => {
  if (typeof navigator === 'undefined') return '';
  // navigator.language returns "en-US", "pt-BR", etc.
  const locale = navigator.language || '';
  const parts = locale.split('-');
  return parts.length > 1 ? parts[1].toUpperCase() : '';
};
