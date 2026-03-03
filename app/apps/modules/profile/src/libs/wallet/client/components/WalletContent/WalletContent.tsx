'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SelectCard, toast } from '@rush88/ui';
import { formatNumber } from '@rush88/utils';
import { AvailableCurrency } from '@/libs/wallet/shared/types';
import { walletContentStyles } from './WalletContent.styles';
import { CurrencyGroup } from './CurrencyGroup';
import { CurrencySection } from './CurrencySection';

const ACTIVE_MONEY: {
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

const ACTIVE_CRYPTO: {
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

const AVAILABLE_MONEY: AvailableCurrency[] = [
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

const AVAILABLE_CRYPTO: AvailableCurrency[] = [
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

export const WalletContent = () => {
  const { t, i18n } = useTranslation('wallet');
  const locale = i18n.resolvedLanguage ?? 'en';
  const [selectedId, setSelectedId] = useState<string>(ACTIVE_MONEY[0].id);
  const [toggles, setToggles] = useState<Record<string, boolean>>(() => {
    const allCurrencies = [...AVAILABLE_MONEY, ...AVAILABLE_CRYPTO];
    return Object.fromEntries(
      allCurrencies.map(({ id, isEnabled }) => [id, isEnabled]),
    );
  });

  const handleToggle = (id: string, checked: boolean) => {
    setToggles(prev => ({ ...prev, [id]: checked }));
  };

  const handleCurrencyClick = (currency: { id: string; name: string }) => {
    setSelectedId(currency.id);
    toast.success(t('walletContent.setAsDefault', { name: currency.name }));
  };

  return (
    <main className="space-y-3 px-4 py-2 sm:space-y-4 sm:p-4 sm:px-8">
      <CurrencySection title={t('walletContent.activeCurrency')}>
        <CurrencyGroup label={t('walletContent.money')}>
          {ACTIVE_MONEY.map(activeMoney => (
            <SelectCard
              withActiveStatus
              activeLabel={t('walletContent.activeLabel')}
              key={activeMoney.id}
              active={selectedId === activeMoney.id}
              onClick={() => handleCurrencyClick(activeMoney)}
              icon={activeMoney.icon}
              text={activeMoney.name}
              value={formatNumber(activeMoney.balance, locale, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            />
          ))}
        </CurrencyGroup>
        <CurrencyGroup label={t('walletContent.crypto')} withSeparator>
          {ACTIVE_CRYPTO.map(activeCrypto => (
            <SelectCard
              withActiveStatus
              activeLabel={t('walletContent.activeLabel')}
              key={activeCrypto.id}
              active={selectedId === activeCrypto.id}
              onClick={() => handleCurrencyClick(activeCrypto)}
              icon={activeCrypto.icon}
              text={activeCrypto.name}
              value={formatNumber(activeCrypto.balance, locale, {
                minimumFractionDigits: 8,
                maximumFractionDigits: 8,
              })}
            />
          ))}
        </CurrencyGroup>
      </CurrencySection>

      <CurrencySection title={t('walletContent.otherAvailableCurrencies')}>
        <CurrencyGroup label={t('walletContent.money')}>
          {AVAILABLE_MONEY.map(availableMoney => (
            <SelectCard
              key={availableMoney.id}
              icon={availableMoney.icon}
              text={availableMoney.name}
              value={t('walletContent.activeMethods', {
                count: availableMoney.activeMethods,
              })}
              toggleChecked={toggles[availableMoney.id]}
              onToggle={checked => handleToggle(availableMoney.id, checked)}
              valueClassName={
                walletContentStyles.otherAvailableCurrencies.valueClassName
              }
            />
          ))}
        </CurrencyGroup>
        <CurrencyGroup label={t('walletContent.crypto')} withSeparator>
          {AVAILABLE_CRYPTO.map(availableCrypto => (
            <SelectCard
              key={availableCrypto.id}
              icon={availableCrypto.icon}
              text={availableCrypto.name}
              value={t('walletContent.activeMethods', {
                count: availableCrypto.activeMethods,
              })}
              toggleChecked={toggles[availableCrypto.id]}
              onToggle={checked => handleToggle(availableCrypto.id, checked)}
              valueClassName={
                walletContentStyles.otherAvailableCurrencies.valueClassName
              }
            />
          ))}
        </CurrencyGroup>
      </CurrencySection>
    </main>
  );
};
