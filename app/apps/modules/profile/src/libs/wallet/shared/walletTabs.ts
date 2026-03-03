import { PROFILE_ROUTES } from '@/libs/common/shared/routes';

export const WalletTab = {
  wallet: 'wallet',
  transactions: 'transactions',
} as const;

export type WalletTab = (typeof WalletTab)[keyof typeof WalletTab];

export const WALLET_TABS = [
  { value: WalletTab.wallet, path: PROFILE_ROUTES.wallet },
  { value: WalletTab.transactions, path: PROFILE_ROUTES.transactions },
] as const;

export type WalletTabValue = (typeof WALLET_TABS)[number]['value'];

export const DEFAULT_WALLET_TAB: WalletTabValue = WalletTab.wallet;
