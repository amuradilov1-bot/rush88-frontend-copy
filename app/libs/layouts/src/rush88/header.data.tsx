/**
 * TODO: Replace mocked header data with backend-driven values:
 * - wallet balances
 * - authenticated state from unified auth module (merged to dev)
 * - currency display labels should come from i18n/backend config
 */
import React from 'react';

import {
  BTCIcon,
  BNBIcon,
  DOGEIcon,
  ETHIcon,
  LTCIcon,
  TONIcon,
  USDTIcon,
} from './icons';

// TODO: Replace with backend wallet/portfolio summary.
export const cryptoData = [
  { symbol: 'BTC', amount: '0.00', icon: <BTCIcon /> },
  { symbol: 'BNB', amount: '0.00', icon: <BNBIcon /> },
  { symbol: 'USDT', amount: '0.00', icon: <USDTIcon /> },
  { symbol: 'TON', amount: '0.00', icon: <TONIcon /> },
  { symbol: 'ETH', amount: '0.00', icon: <ETHIcon /> },
  { symbol: 'DOGE', amount: '0.00', icon: <DOGEIcon /> },
  { symbol: 'LTC', amount: '0.00', icon: <LTCIcon /> },
];

// TODO: Replace with backend currency balances + i18n labels (or backend-provided labels).
export const currencies = [
  {
    value: 'CLP',
    countryCode: 'CL',
    amount: '10 000 00.00',
    label: 'Chile',
  },
  {
    value: 'IDR',
    countryCode: 'ID',
    amount: '10 000 00.00',
    label: 'Indonesia',
  },
  {
    value: 'COP',
    countryCode: 'CO',
    amount: '10 000 00.00',
    label: 'Colombia',
  },
  {
    value: 'PLN',
    countryCode: 'PL',
    amount: '10 000 00.00',
    label: 'Poland',
  },
  {
    value: 'UAH',
    countryCode: 'UA',
    amount: '10 000 00.00',
    label: 'Ukraine',
  },
  {
    value: 'XOF',
    countryCode: 'GN',
    amount: '10 000 00.00',
    label: 'West Africa',
  },
  {
    value: 'GNF',
    countryCode: 'GN',
    amount: '10 000 00.00',
    label: 'Guinea',
  },
];

// TODO: Replace with backend wallet summary.
export const balance = '1 234 567.89';

export const headerProps = {
  balance,
  cryptoData,
  currencies,
};
