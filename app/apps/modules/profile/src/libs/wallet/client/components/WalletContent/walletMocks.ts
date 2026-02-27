import { AvailableCurrency } from '../../../common/shared/types';

// TODO: Replace with real backend data once wallet integration is complete and remove this file.

export const ACTIVE_MONEY: {
  id: string;
  name: string;
  icon: string;
  balance: number;
  group: 'money';
}[] = [
  { id: 'eur', name: 'EUR', icon: '🇪🇺', balance: 10000, group: 'money' },
  { id: 'dbp', name: 'DBP', icon: '🏴', balance: 0, group: 'money' },
  { id: 'usd', name: 'USD', icon: '🇺🇸', balance: 0, group: 'money' },
];

export const ACTIVE_CRYPTO: {
  id: string;
  name: string;
  icon: string;
  balance: number;
  group: 'crypto';
}[] = [
  { id: 'bnb-1', name: 'BNB', icon: '🔶', balance: 0, group: 'crypto' },
  {
    id: 'bnb-2',
    name: 'BNB',
    icon: '🔶',
    balance: 10000000000000000,
    group: 'crypto',
  },
  { id: 'bnb-3', name: 'BNB', icon: '🔶', balance: 0, group: 'crypto' },
  { id: 'bnb-4', name: 'BNB', icon: '🔶', balance: 0, group: 'crypto' },
  { id: 'bnb-5', name: 'BNB', icon: '🔶', balance: 0, group: 'crypto' },
];

export const AVAILABLE_MONEY: AvailableCurrency[] = [
  {
    id: 'eur-a',
    name: 'EUR',
    icon: '🇪🇺',
    activeMethods: 16,
    group: 'money',
    isEnabled: true,
  },
  {
    id: 'dbp-a',
    name: 'DBP',
    icon: '🏴',
    activeMethods: 16,
    group: 'money',
    isEnabled: false,
  },
  {
    id: 'usd-a',
    name: 'USD',
    icon: '🇺🇸',
    activeMethods: 16,
    group: 'money',
    isEnabled: true,
  },
  {
    id: 'try-a',
    name: 'TRY',
    icon: '🇹🇷',
    activeMethods: 16,
    group: 'money',
    isEnabled: false,
  },
  {
    id: 'rub-a',
    name: 'RUB',
    icon: '🇷🇺',
    activeMethods: 16,
    group: 'money',
    isEnabled: true,
  },
  {
    id: 'uah-a',
    name: 'UAH',
    icon: '🇺🇦',
    activeMethods: 16,
    group: 'money',
    isEnabled: false,
  },
];

export const AVAILABLE_CRYPTO: AvailableCurrency[] = [
  {
    id: 'bnb-a1',
    name: 'BNB',
    icon: '🔶',
    activeMethods: 16,
    group: 'crypto',
    isEnabled: true,
  },
  {
    id: 'bnb-a2',
    name: 'BNB',
    icon: '🔶',
    activeMethods: 16,
    group: 'crypto',
    isEnabled: false,
  },
  {
    id: 'bnb-a3',
    name: 'BNB',
    icon: '🔶',
    activeMethods: 16,
    group: 'crypto',
    isEnabled: true,
  },
  {
    id: 'bnb-a4',
    name: 'BNB',
    icon: '🔶',
    activeMethods: 16,
    group: 'crypto',
    isEnabled: false,
  },
  {
    id: 'bnb-a5',
    name: 'BNB',
    icon: '🔶',
    activeMethods: 16,
    group: 'crypto',
    isEnabled: true,
  },
  {
    id: 'bnb-a6',
    name: 'BNB',
    icon: '🔶',
    activeMethods: 16,
    group: 'crypto',
    isEnabled: false,
  },
  {
    id: 'bnb-a7',
    name: 'BNB',
    icon: '🔶',
    activeMethods: 16,
    group: 'crypto',
    isEnabled: true,
  },
  {
    id: 'bnb-a8',
    name: 'BNB',
    icon: '🔶',
    activeMethods: 16,
    group: 'crypto',
    isEnabled: false,
  },
];
