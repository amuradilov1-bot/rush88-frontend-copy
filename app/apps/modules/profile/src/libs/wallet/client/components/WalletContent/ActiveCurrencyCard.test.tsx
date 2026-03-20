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
  SelectCard: ({
    value,
    label,
    active,
    onClick,
    onToggle,
  }: {
    value?: string;
    label?: string;
    active?: boolean;
    onClick?: () => void;
    onToggle?: () => void;
  }) => (
    <div
      data-testid="select-card"
      data-value={value}
      data-label={label ?? ''}
      data-active={active ? 'true' : 'false'}
      onClick={onClick}
      data-has-toggle="true"
    >
      <button data-testid="toggle-btn" onClick={onToggle} />
    </div>
  ),
}));

jest.mock('@casino/utils', () => ({
  formatNumber: (
    _n: number,
    _locale: string,
    _opts: { minimumFractionDigits?: number; maximumFractionDigits?: number },
  ) => `formatted:${_n}:fd${_opts?.maximumFractionDigits ?? '?'}`,
}));

const MOCK_RATES: Record<string, Record<string, string>> = {
  BNB: { EUR: '420', USD: '450' },
};

jest.mock('@casino/api', () => ({
  useGetCurrencyExchangeQuery: ({
    request,
  }: {
    request: { params: { from: string; to: string } };
  }) => {
    const rate = MOCK_RATES[request.params.from]?.[request.params.to];
    if (!rate) return { data: undefined };
    return { data: { data: [{ exchange: rate }] } };
  },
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
      'formatted:1:fd8',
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
    expect(card).toHaveAttribute('data-value', 'formatted:420:fd2');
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
    expect(card).toHaveAttribute('data-value', 'formatted:450:fd2');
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
      'formatted:1000:fd2',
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
      'formatted:5:fd8',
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
      'formatted:1:fd8',
    );
  });
});

describe('ActiveCurrencyCard — active vs inactive state', () => {
  it('renders active label when selectedId matches currency.id', () => {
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
    const card = screen.getByTestId('select-card');
    expect(card).toHaveAttribute('data-label', 'walletContent.activeLabel');
    expect(card).toHaveAttribute('data-active', 'true');
  });

  it('renders no label when selectedId does not match currency.id', () => {
    render(
      <ActiveCurrencyCard
        currency={baseCryptoCurrency}
        selectedId="other-id"
        fractionDigits={8}
        onCardClick={jest.fn()}
        onToggleOff={jest.fn()}
        displayMode={DisplayMode.crypto}
        fiatCurrency={FiatCurrency.EUR}
      />,
    );
    const card = screen.getByTestId('select-card');
    expect(card).toHaveAttribute('data-label', '');
    expect(card).toHaveAttribute('data-active', 'false');
  });
});

describe('ActiveCurrencyCard — zero balance edge case', () => {
  it('crypto with balance=0 in fiat mode shows converted 0, not fallback', () => {
    const zeroCrypto = { ...baseCryptoCurrency, balance: 0 };
    render(
      <ActiveCurrencyCard
        currency={zeroCrypto}
        selectedId="bnb-1"
        fractionDigits={8}
        onCardClick={jest.fn()}
        onToggleOff={jest.fn()}
        displayMode={DisplayMode.fiat}
        fiatCurrency={FiatCurrency.EUR}
      />,
    );
    // 0 * 420 = 0, but converted (0) !== null, so should show fiat 0 with 2 fd
    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'formatted:0:fd2',
    );
  });
});
