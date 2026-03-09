// TODO: Remove/replace with actual API response types once backend integration is added.
import { CurrencyGroup } from './CurrencyGroup';

export type WalletCurrency = {
  id: string;
  name: string;
  icon: string;
  balance: string;
  group: CurrencyGroup;
};
