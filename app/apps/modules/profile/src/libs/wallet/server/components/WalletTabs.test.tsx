import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { WalletTabs } from './WalletTabs';
import { PROFILE_ROUTES } from '@/libs/common/shared/routes';

jest.mock('../../../i18n', () => ({
  getTranslation: jest.fn().mockResolvedValue({ t: (key: string) => key }),
}));

jest.mock('./DepositButton', () => ({
  DepositButton: () => <div data-testid="deposit-button" />,
}));

jest.mock('../../client/components', () => ({
  WalletTabsRoot: ({
    locale,
    children,
  }: {
    locale?: string;
    children: React.ReactNode;
  }) => {
    return <div data-testid="wallet-tabs-root">{children}</div>;
  },
  ScrollOverflowContainer: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

jest.mock('@rush88/ui', () => ({
  TabsList: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  TabsTrigger: ({
    children,
    activeTabClassName,
  }: {
    children: React.ReactNode;
    activeTabClassName?: string;
  }) => <div data-active-class={activeTabClassName}>{children}</div>,
}));

describe('WalletTabs', () => {
  it('renders wallet tab', async () => {
    const jsx = await WalletTabs({});
    render(jsx);
    expect(screen.getByText('myWallet')).toBeInTheDocument();
  });

  it('renders transactions tab', async () => {
    const jsx = await WalletTabs({});
    render(jsx);
    expect(screen.getByText('transactionHistory')).toBeInTheDocument();
  });

  it('renders DepositButton', async () => {
    const jsx = await WalletTabs({});
    render(jsx);
    expect(screen.getByTestId('deposit-button')).toBeInTheDocument();
  });

  it('wallet tab link href equals PROFILE_ROUTES.wallet', async () => {
    const jsx = await WalletTabs({});
    render(jsx);
    const walletLink = screen.getByText('myWallet').closest('a');
    expect(walletLink).toHaveAttribute('href', PROFILE_ROUTES.wallet);
  });

  it('transactions tab link href equals PROFILE_ROUTES.transactions', async () => {
    const jsx = await WalletTabs({});
    render(jsx);
    const transactionsLink = screen
      .getByText('transactionHistory')
      .closest('a');
    expect(transactionsLink).toHaveAttribute(
      'href',
      PROFILE_ROUTES.transactions,
    );
  });
});
