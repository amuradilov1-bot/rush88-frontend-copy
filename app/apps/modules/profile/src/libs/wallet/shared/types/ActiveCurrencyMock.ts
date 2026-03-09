// TODO: Remove/replace with actual API response types once backend integration is added.
import { CurrencyGroup } from './CurrencyGroup';

export type ActiveCurrencyMock = {
  id: string;
  name: string;
  icon: string;
  balance: number;
  group: CurrencyGroup;
  isDefault: boolean;
  hasPendingTransactions: boolean;
  isLockedByCompliance: boolean;
  hasActiveWagering: boolean;
};
