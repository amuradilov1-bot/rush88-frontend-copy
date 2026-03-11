export const FiatCurrency = { EUR: 'EUR', USD: 'USD' } as const;
export type FiatCurrency = (typeof FiatCurrency)[keyof typeof FiatCurrency];
