import dayjs from 'dayjs';

export const DATE_OF_BIRTH_DAY_OPTIONS: { label: string; value: string }[] =
  Array.from({ length: 31 }, (_, i) => {
    const n = i + 1;
    const value = String(n);
    return { label: value, value };
  });

export const DATE_OF_BIRTH_MONTH_OPTIONS: { label: string; value: string }[] =
  Array.from({ length: 12 }, (_, i) => {
    const monthIndex = i; // 0-based month index
    const label = dayjs().month(monthIndex).format('MMMM');
    const value = String(monthIndex + 1).padStart(2, '0');
    return { label, value };
  });

export function getDateOfBirthYearOptions(
  currentYear: number = new Date().getFullYear(),
  range = 100,
): { label: string; value: string }[] {
  return Array.from({ length: range }, (_, i) => {
    const year = currentYear - i;
    const value = String(year);
    return { label: value, value };
  });
}
