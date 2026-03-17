import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AvailableCurrencyCard } from './AvailableCurrencyCard';
import {
  AvailableCurrency,
  CurrencyGroup,
  CurrencyStatus,
} from '@/libs/wallet/shared/types';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

jest.mock('@casino/ui', () => ({
  SelectCard: ({ value }: { value?: string }) => (
    <div data-testid="select-card" data-value={value} />
  ),
}));

const baseCurrency: AvailableCurrency = {
  id: 'eur-1',
  name: 'EUR',
  icon: '🇪🇺',
  canDeposit: true,
  canWithdraw: true,
  group: CurrencyGroup.money,
  isEnabled: true,
  status: CurrencyStatus.regular,
};

describe('AvailableCurrencyCard', () => {
  it('shows deposit & withdraw label when both operations are available', () => {
    render(
      <AvailableCurrencyCard currency={baseCurrency} onClick={jest.fn()} />,
    );

    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'walletContent.labels.depositWithdraw',
    );
  });

  it('shows deposit only label when only deposit is available', () => {
    render(
      <AvailableCurrencyCard
        currency={{
          ...baseCurrency,
          canDeposit: true,
          canWithdraw: false,
        }}
        onClick={jest.fn()}
      />,
    );

    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'walletContent.labels.depositOnly',
    );
  });

  it('shows withdraw only label when only withdraw is available', () => {
    render(
      <AvailableCurrencyCard
        currency={{
          ...baseCurrency,
          canDeposit: false,
          canWithdraw: true,
        }}
        onClick={jest.fn()}
      />,
    );

    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'walletContent.labels.withdrawOnly',
    );
  });

  it('shows unavailable label when neither deposit nor withdraw is available', () => {
    render(
      <AvailableCurrencyCard
        currency={{
          ...baseCurrency,
          canDeposit: false,
          canWithdraw: false,
        }}
        onClick={jest.fn()}
      />,
    );

    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'walletContent.labels.unavailable',
    );
  });

  it('shows unavailable label when currency status is not regular', () => {
    render(
      <AvailableCurrencyCard
        currency={{
          ...baseCurrency,
          canDeposit: true,
          canWithdraw: true,
          status: CurrencyStatus.restricted,
        }}
        onClick={jest.fn()}
      />,
    );

    expect(screen.getByTestId('select-card')).toHaveAttribute(
      'data-value',
      'walletContent.labels.unavailable',
    );
  });
});
