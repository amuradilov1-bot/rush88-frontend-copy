import type { ParsedDate } from './parseDate';

export const formatDate = ({ year, month, day }: ParsedDate): string => {
  if (!year || !month || !day) {
    return '';
  }

  const normalizedYear = year.padStart(4, '0');
  const normalizedMonth = month.padStart(2, '0');
  const normalizedDay = day.padStart(2, '0');

  return `${normalizedYear}-${normalizedMonth}-${normalizedDay}`;
};
