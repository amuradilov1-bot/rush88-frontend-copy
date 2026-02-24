import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { usePathname } from 'next/navigation';
import { WalletTabsRoot } from './WalletTabsRoot';
import { PROFILE_ROUTES } from '@/libs/common/shared/routes';
import { DEFAULT_WALLET_TAB } from '@/libs/wallet/common/shared';

jest.mock('next/navigation', () => ({ usePathname: jest.fn() }));

jest.mock('@rush88/ui', () => ({
  Tabs: ({ value, children }: { value: string; children: React.ReactNode }) => (
    <div data-testid="tabs" data-value={value}>
      {children}
    </div>
  ),
}));

const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;

describe('WalletTabsRoot', () => {
  it('sets value to "wallet" when pathname is PROFILE_ROUTES.wallet', () => {
    mockUsePathname.mockReturnValue(PROFILE_ROUTES.wallet);
    render(<WalletTabsRoot>content</WalletTabsRoot>);
    expect(screen.getByTestId('tabs')).toHaveAttribute('data-value', 'wallet');
  });

  it('sets value to "transactions" when pathname is PROFILE_ROUTES.transactions', () => {
    mockUsePathname.mockReturnValue(PROFILE_ROUTES.transactions);
    render(<WalletTabsRoot>content</WalletTabsRoot>);
    expect(screen.getByTestId('tabs')).toHaveAttribute(
      'data-value',
      'transactions',
    );
  });

  it('falls back to DEFAULT_WALLET_TAB for an unknown pathname', () => {
    mockUsePathname.mockReturnValue('/profile/unknown');
    render(<WalletTabsRoot>content</WalletTabsRoot>);
    expect(screen.getByTestId('tabs')).toHaveAttribute(
      'data-value',
      DEFAULT_WALLET_TAB,
    );
  });

  it('sets value to "transactions" for a sub-path of transactions', () => {
    mockUsePathname.mockReturnValue('/profile/wallet/transactions/123');
    render(<WalletTabsRoot>content</WalletTabsRoot>);
    expect(screen.getByTestId('tabs')).toHaveAttribute(
      'data-value',
      'transactions',
    );
  });
});
