import { ActiveCurrency, AvailableCurrency } from '@/libs/wallet/shared/types';

export type WalletCurrenciesState = {
  activeMoney: ActiveCurrency[];
  activeCrypto: ActiveCurrency[];
  availableMoney: AvailableCurrency[];
  availableCrypto: AvailableCurrency[];
};
