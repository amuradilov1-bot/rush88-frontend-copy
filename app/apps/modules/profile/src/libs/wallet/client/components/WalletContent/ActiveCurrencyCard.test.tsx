import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ActiveCurrencyCard } from './ActiveCurrencyCard';
import {
  CurrencyGroup,
  DisplayMode,
  FiatCurrency,
} from '@/libs/wallet/shared/types';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { resolvedLanguage: 'en' },
  }),
}));

jest.mock('@casino/ui', () => ({
  SelectCard: ({ value }: { value?: string }) => (
    <div data-testid="select-card" data-value={value} />
  ),
}));

jest.mock('@casino/utils', () => ({
  formatNumber: (_n: number, _locale: string, _opts: unknown) =>
    `formatted:${_n}`,
}));

const baseCryptoCurrency = {
  id: 'bnb-1',
  name: 'BNB',
  icon: '🔶',
  balance: 1,
  group: CurrencyGroup.crypto,
  isDefault: false,
  hasPendingTransactions: false,
  isLockedByCompliance: false,
  hasActiveWagering: false,
};

const baseMoneyurrency = {
  id: 'eur-1',
  name: 'EUR',
  icon: '🇪🇺',
  balance: 1000,
  group: CurrencyGroup.money,
  isDefault: true,
  hasPendingTransactions: false,
  isLockedByCompliance: false,
  hasActiveWagering: false,
};

describe('ActiveCurrencyCard — display mode', () => {
  it('in crypto mode, shows native balance', () => {
    render(
      <ActiveCurrencyCard
        currency={baseCryptoCurrency}
        selectedId="bnb-1"
        fractionDigits={8}
        onCardClick={jest.fn()}
        onToggleOff={jest.fn()}
        displayMode={DisplayMode.crypto}
        fiatCurrency={FiatCurrency.EUR}
      />,
    );
    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'formatted:1',
    );
  });

  it('in fiat mode with crypto card, shows converted fiat balance', () => {
    render(
      <ActiveCurrencyCard
        currency={baseCryptoCurrency}
        selectedId="bnb-1"
        fractionDigits={8}
        onCardClick={jest.fn()}
        onToggleOff={jest.fn()}
        displayMode={DisplayMode.fiat}
        fiatCurrency={FiatCurrency.EUR}
      />,
    );
    // BNB rate is 420 EUR, so 1 BNB = 420 EUR → formatNumber(420, ...)
    const card = screen.getByTestId('select-card');
    expect(card).toHaveAttribute('data-value', 'formatted:420');
  });

  it('in fiat mode with crypto card and USD, shows USD converted balance', () => {
    render(
      <ActiveCurrencyCard
        currency={baseCryptoCurrency}
        selectedId="bnb-1"
        fractionDigits={8}
        onCardClick={jest.fn()}
        onToggleOff={jest.fn()}
        displayMode={DisplayMode.fiat}
        fiatCurrency={FiatCurrency.USD}
      />,
    );
    // BNB rate is 450 USD
    const card = screen.getByTestId('select-card');
    expect(card).toHaveAttribute('data-value', 'formatted:450');
  });

  it('money card is unaffected by fiat displayMode — shows native balance', () => {
    render(
      <ActiveCurrencyCard
        currency={baseMoneyurrency}
        selectedId="eur-1"
        fractionDigits={2}
        onCardClick={jest.fn()}
        onToggleOff={jest.fn()}
        displayMode={DisplayMode.fiat}
        fiatCurrency={FiatCurrency.EUR}
      />,
    );
    // Money cards always show native balance regardless of displayMode
    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'formatted:1000',
    );
  });

  it('falls back to native balance when no conversion rate available', () => {
    const unknownCrypto = {
      ...baseCryptoCurrency,
      name: 'UNKNOWN_XYZ',
      balance: 5,
    };
    render(
      <ActiveCurrencyCard
        currency={unknownCrypto}
        selectedId="bnb-1"
        fractionDigits={8}
        onCardClick={jest.fn()}
        onToggleOff={jest.fn()}
        displayMode={DisplayMode.fiat}
        fiatCurrency={FiatCurrency.EUR}
      />,
    );
    // No rate → fallback to native balance
    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'formatted:5',
    );
  });

  it('works without displayMode/fiatCurrency props (backward compatible)', () => {
    render(
      <ActiveCurrencyCard
        currency={baseCryptoCurrency}
        selectedId="bnb-1"
        fractionDigits={8}
        onCardClick={jest.fn()}
        onToggleOff={jest.fn()}
      />,
    );
    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'formatted:1',
    );
  });
});
