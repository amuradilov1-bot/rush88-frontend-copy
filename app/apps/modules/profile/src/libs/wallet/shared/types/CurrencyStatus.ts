// TODO: Remove/replace with actual API response types once backend integration is added.
export const CurrencyStatus = {
  regular: 'regular',
  restricted: 'restricted',
  temporarilyDisabled: 'temporarily-disabled',
} as const;

export type CurrencyStatus =
  (typeof CurrencyStatus)[keyof typeof CurrencyStatus];
