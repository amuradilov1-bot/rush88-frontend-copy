'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SelectCard } from '@rush88/ui';
import { formatNumber } from '@rush88/utils';
import { CurrencyGroup } from './CurrencyGroup';
import { CurrencySection } from './CurrencySection';
import {
  ACTIVE_MONEY,
  ACTIVE_CRYPTO,
  AVAILABLE_MONEY,
  AVAILABLE_CRYPTO,
} from './walletMocks';

const COMPONENT_CONFIG = {
  otherAvailableCurrencies: {
    valueClassName: 'text-xs font-medium text-brand-text-100 break-normal',
  },
};

export const WalletContent = ({ locale }: { locale: string }) => {
  const { t } = useTranslation('wallet');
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

  return (
    <main className="space-y-3 px-4 py-2 sm:space-y-4 sm:p-4 sm:px-8">
      <CurrencySection title={t('walletContent.activeCurrency')}>
        <CurrencyGroup label={t('walletContent.money')}>
          {ACTIVE_MONEY.map(activeMoney => (
            <SelectCard
              withActiveStatus
              key={activeMoney.id}
              active={selectedId === activeMoney.id}
              onClick={() => setSelectedId(activeMoney.id)}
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
              key={activeCrypto.id}
              active={selectedId === activeCrypto.id}
              onClick={() => setSelectedId(activeCrypto.id)}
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
                COMPONENT_CONFIG.otherAvailableCurrencies.valueClassName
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
                COMPONENT_CONFIG.otherAvailableCurrencies.valueClassName
              }
            />
          ))}
        </CurrencyGroup>
      </CurrencySection>
    </main>
  );
};
