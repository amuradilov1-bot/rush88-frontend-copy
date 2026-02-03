import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

// --- next/navigation mock ---
const pushMock = jest.fn();
const usePathnameMock = jest.fn(() => '/profile/avatar');

jest.mock('next/navigation', () => {
  return {
    useRouter: () => ({
      push: pushMock,
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
    }),
    usePathname: () => usePathnameMock(),
    useSearchParams: () => new URLSearchParams(''),
  };
});

// --- @rush88/ui mock (Tabs) ---
jest.mock('@rush88/ui', () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const ReactLocal = require('react');

  const TabsContext = ReactLocal.createContext({
    onValueChange: undefined as any,
  });

  function Tabs(props: any) {
    return ReactLocal.createElement(
      TabsContext.Provider,
      { value: { onValueChange: props.onValueChange } },
      ReactLocal.createElement(
        'div',
        { 'data-testid': 'tabs-root' },
        props.children,
      ),
    );
  }

  function TabsList(props: any) {
    return ReactLocal.createElement('div', { role: 'tablist' }, props.children);
  }

  function TabsTrigger(props: any) {
    const ctx = ReactLocal.useContext(TabsContext);
    return ReactLocal.createElement(
      'button',
      {
        type: 'button',
        role: 'tab',
        onClick: () => ctx.onValueChange && ctx.onValueChange(props.value),
      },
      props.children,
    );
  }

  return { Tabs, TabsList, TabsTrigger };
});

import { ProfileTabs } from './ProfileTabs';

const labels = {
  dashboard: 'Dashboard',
  wallet: 'Wallet',
  info: 'User Info',
  avatar: 'Avatar',
  settings: 'Settings',
  kyc: 'KYC',
  referral: 'Refer-a-Friend',
  bonus: 'Bonus Info',
  history: 'Game history',
};

describe('ProfileTabs (client)', () => {
  beforeEach(() => {
    pushMock.mockClear();
    usePathnameMock.mockClear();
    usePathnameMock.mockReturnValue('/profile/avatar');
  });

  it('renders tab labels', () => {
    render(<ProfileTabs labels={labels} />);
    expect(screen.getByRole('tab', { name: 'Avatar' })).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Wallet' })).toBeTruthy();
  });

  it('pushes correct route on tab click', () => {
    render(<ProfileTabs labels={labels} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Wallet' }));
    expect(pushMock).toHaveBeenCalledWith('/profile/wallet');
  });
});
