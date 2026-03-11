'use client';
import {
  ActiveCurrency,
  AvailableCurrency,
  CurrencyStatus,
} from '@/libs/wallet/shared/types';
import { CurrencyGroup } from './CurrencyGroup';
import { CurrencySection } from './CurrencySection';
import { useWalletContent } from './hooks';
import { ActiveCurrencyCard } from './ActiveCurrencyCard';
import { AvailableCurrencyCard } from './AvailableCurrencyCard';
import { WalletModals } from './WalletModals';
import { DisplayModeControls } from './DisplayModeControls';
import { CurrencyGroup as CurrencyGroupType } from '@/libs/wallet/shared/types';

const ACTIVE_MONEY: ActiveCurrency[] = [
  {
    id: 'eur',
    name: 'EUR',
    icon: '🇪🇺',
    balance: 10000,
    group: CurrencyGroupType.money,
    isDefault: true,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
  {
    id: 'dbp',
    name: 'DBP',
    icon: '🏴',
    balance: 0,
    group: CurrencyGroupType.money,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
  {
    id: 'usd',
    name: 'USD',
    icon: '🇺🇸',
    balance: 0,
    group: CurrencyGroupType.money,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
];

const ACTIVE_CRYPTO: ActiveCurrency[] = [
  {
    id: 'bnb-1',
    name: 'BNB',
    icon: '🔶',
    balance: 0,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: true,
    hasActiveWagering: false,
  },
  {
    id: 'bnb-2',
    name: 'BNB',
    icon: '🔶',
    balance: 10000000000000000,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
  {
    id: 'bnb-3',
    name: 'BNB',
    icon: '🔶',
    balance: 0,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: true,
  },
  {
    id: 'bnb-4',
    name: 'BNB',
    icon: '🔶',
    balance: 0,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
  {
    id: 'bnb-5',
    name: 'BNB',
    icon: '🔶',
    balance: 0,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
];

const AVAILABLE_MONEY: AvailableCurrency[] = [
  {
    id: 'eur-a',
    name: 'EUR',
    icon: '🇪🇺',
    canDeposit: true,
    canWithdraw: true,
    group: CurrencyGroupType.money,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'dbp-a',
    name: 'DBP',
    icon: '🏴',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.money,
    isEnabled: false,
    status: CurrencyStatus.temporarilyDisabled,
  },
  {
    id: 'usd-a',
    name: 'USD',
    icon: '🇺🇸',
    canDeposit: true,
    canWithdraw: false,
    group: CurrencyGroupType.money,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'try-a',
    name: 'TRY',
    icon: '🇹🇷',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.money,
    isEnabled: false,
    status: CurrencyStatus.restricted,
  },
  {
    id: 'rub-a',
    name: 'RUB',
    icon: '🇷🇺',
    canDeposit: false,
    canWithdraw: true,
    group: CurrencyGroupType.money,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'uah-a',
    name: 'UAH',
    icon: '🇺🇦',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.money,
    isEnabled: false,
    status: CurrencyStatus.temporarilyDisabled,
  },
];

const AVAILABLE_CRYPTO: AvailableCurrency[] = [
  {
    id: 'bnb-a1',
    name: 'BNB',
    icon: '🔶',
    canDeposit: true,
    canWithdraw: true,
    group: CurrencyGroupType.crypto,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'bnb-a2',
    name: 'BNB',
    icon: '🔶',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: false,
    status: CurrencyStatus.restricted,
  },
  {
    id: 'bnb-a3',
    name: 'BNB',
    icon: '🔶',
    canDeposit: true,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'bnb-a4',
    name: 'BNB',
    icon: '🔶',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: false,
    status: CurrencyStatus.temporarilyDisabled,
  },
  {
    id: 'bnb-a5',
    name: 'BNB',
    icon: '🔶',
    canDeposit: false,
    canWithdraw: true,
    group: CurrencyGroupType.crypto,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'bnb-a6',
    name: 'BNB',
    icon: '🔶',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: false,
    status: CurrencyStatus.restricted,
  },
  {
    id: 'bnb-a7',
    name: 'BNB',
    icon: '🔶',
    canDeposit: true,
    canWithdraw: true,
    group: CurrencyGroupType.crypto,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'bnb-a8',
    name: 'BNB',
    icon: '🔶',
    canDeposit: true,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: false,
    status: CurrencyStatus.temporarilyDisabled,
  },
];

export const WalletContent = () => {
  const {
    t,
    activeMoney,
    activeCrypto,
    availableMoney,
    availableCrypto,
    selectedId,
    handleActiveCardClick,
    handleActiveToggleOff,
    handleAvailableCardClick,
    modal,
    otherActives,
    closeModal,
    handleSelectNewDefaultId,
    handleConfirmDeactivate,
    handleConfirmActivate,
    handleConfirmSetDefault,
    handleConfirmSelectNewDefault,
    displayMode,
    fiatCurrency,
    setDisplayMode,
    setFiatCurrency,
  } = useWalletContent(
    ACTIVE_MONEY,
    ACTIVE_CRYPTO,
    AVAILABLE_MONEY,
    AVAILABLE_CRYPTO,
  );

  return (
    <main className="space-y-3 px-4 py-2 sm:space-y-4 sm:p-4 sm:px-8">
      <div className="flex justify-start sm:justify-end">
        <DisplayModeControls
          displayMode={displayMode}
          fiatCurrency={fiatCurrency}
          onDisplayModeChange={setDisplayMode}
          onFiatCurrencyChange={setFiatCurrency}
        />
      </div>
      <CurrencySection
        title={t('walletContent.activeCurrency')}
        description={t('walletContent.activeCurrencyDescription')}
      >
        <CurrencyGroup label={t('walletContent.money')}>
          {activeMoney.map(money => (
            <ActiveCurrencyCard
              key={money.id}
              currency={money}
              selectedId={selectedId}
              fractionDigits={2}
              onCardClick={handleActiveCardClick}
              onToggleOff={handleActiveToggleOff}
            />
          ))}
        </CurrencyGroup>
        <CurrencyGroup label={t('walletContent.crypto')} withSeparator>
          {activeCrypto.map(crypto => (
            <ActiveCurrencyCard
              key={crypto.id}
              currency={crypto}
              selectedId={selectedId}
              fractionDigits={8}
              onCardClick={handleActiveCardClick}
              onToggleOff={handleActiveToggleOff}
              displayMode={displayMode}
              fiatCurrency={fiatCurrency}
            />
          ))}
        </CurrencyGroup>
      </CurrencySection>

      <CurrencySection title={t('walletContent.otherAvailableCurrencies')}>
        <CurrencyGroup label={t('walletContent.money')}>
          {availableMoney.map(money => (
            <AvailableCurrencyCard
              key={money.id}
              currency={money}
              onClick={handleAvailableCardClick}
            />
          ))}
        </CurrencyGroup>
        <CurrencyGroup label={t('walletContent.crypto')} withSeparator>
          {availableCrypto.map(crypto => (
            <AvailableCurrencyCard
              key={crypto.id}
              currency={crypto}
              onClick={handleAvailableCardClick}
            />
          ))}
        </CurrencyGroup>
      </CurrencySection>

      <WalletModals
        modal={modal}
        otherActives={otherActives}
        onClose={closeModal}
        onSelectNewDefaultId={handleSelectNewDefaultId}
        onConfirmDeactivate={handleConfirmDeactivate}
        onConfirmActivate={handleConfirmActivate}
        onConfirmSetDefault={handleConfirmSetDefault}
        onConfirmSelectNewDefault={handleConfirmSelectNewDefault}
      />
    </main>
  );
};
