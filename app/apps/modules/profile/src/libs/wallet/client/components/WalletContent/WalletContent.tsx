'use client';
import { ActiveCurrency, AvailableCurrency } from '@/libs/wallet/shared/types';
import { CurrencyGroup } from './CurrencyGroup';
import { CurrencySection } from './CurrencySection';
import { useWalletContent } from './hooks';
import { ActiveCurrencyCard } from './ActiveCurrencyCard';
import { AvailableCurrencyCard } from './AvailableCurrencyCard';
import { WalletModals } from './WalletModals';
import { DisplayModeControls } from './DisplayModeControls';

type WalletContentProps = {
  activeMoney: ActiveCurrency[];
  activeCrypto: ActiveCurrency[];
  availableMoney: AvailableCurrency[];
  availableCrypto: AvailableCurrency[];
};

export const WalletContent = ({
  activeMoney: initialActiveMoney,
  activeCrypto: initialActiveCrypto,
  availableMoney: initialAvailableMoney,
  availableCrypto: initialAvailableCrypto,
}: WalletContentProps) => {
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
    initialActiveMoney,
    initialActiveCrypto,
    initialAvailableMoney,
    initialAvailableCrypto,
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
