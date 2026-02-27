// TODO: Remove these types once we have real backend data and replace with actual API response types.
export type WalletCurrency = {
  id: string;
  name: string;
  icon: string;
  balance: string;
  group: 'money' | 'crypto';
};

export type AvailableCurrency = {
  id: string;
  name: string;
  icon: string;
  activeMethods: number;
  group: 'money' | 'crypto';
  isEnabled: boolean;
};
