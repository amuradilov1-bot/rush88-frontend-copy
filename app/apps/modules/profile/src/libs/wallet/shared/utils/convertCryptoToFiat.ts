import { FiatCurrency } from '@/libs/wallet/shared/types';

// TODO: Replace MOCK_EXCHANGE_RATES with real API exchange rates integration.
const MOCK_EXCHANGE_RATES: Record<string, Record<string, number>> = {
  BNB: { EUR: 420, USD: 450 },
  ETH: { EUR: 2800, USD: 3000 },
  BTC: { EUR: 55000, USD: 59000 },
};

export const convertCryptoToFiat = (
  currencyName: string,
  balance: number,
  fiatSymbol: FiatCurrency,
): number | null => {
  const rates = MOCK_EXCHANGE_RATES[currencyName];

  if (!rates) return null;

  const rate = rates[fiatSymbol];
  if (rate === undefined) return null;

  return balance * rate;
};
