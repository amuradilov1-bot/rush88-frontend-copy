// TODO: Remove/replace with actual API response types once backend integration is added.

export const CurrencyGroup = {
  money: 'money',
  crypto: 'crypto',
} as const;

export type CurrencyGroup = (typeof CurrencyGroup)[keyof typeof CurrencyGroup];
