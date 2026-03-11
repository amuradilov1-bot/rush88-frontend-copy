// TODO: Remove/replace with actual API response types once backend integration is added.
import { CurrencyGroup } from './CurrencyGroup';
import { CurrencyStatus } from './CurrencyStatus';

export type AvailableCurrency = {
  id: string;
  name: string;
  icon: string;
  canDeposit: boolean;
  canWithdraw: boolean;
  group: CurrencyGroup;
  isEnabled: boolean;
  status: CurrencyStatus;
};
