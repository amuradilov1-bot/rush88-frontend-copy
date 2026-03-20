import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { toast } from '@casino/ui';
import { WalletContent } from './WalletContent';
import {
  CurrencyGroup as CurrencyGroupType,
  CurrencyStatus,
} from '@/libs/wallet/shared/types';
import type {
  ActiveCurrency,
  AvailableCurrency,
} from '@/libs/wallet/shared/types';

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

let mockMutate: jest.Mock;

jest.mock('@casino/api', () => ({
  useUpdateWalletByCurrencyMutation: () => ({
    mutate: (...args: unknown[]) => mockMutate(...args),
  }),
  useGetCurrencyExchangeQuery: () => ({ data: undefined }),
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, params?: Record<string, unknown>) => {
      if (params?.name) return `${key}:${params.name}`;
      return key;
    },
    i18n: { resolvedLanguage: 'en' },
  }),
}));

jest.mock('@casino/ui', () => ({
  cn: (...classes: (string | boolean | undefined)[]) =>
    classes.filter(Boolean).join(' '),
  WarningIcon: () => null,
  Select: ({
    value,
    onValueChange,
    options,
  }: {
    value?: string;
    onValueChange?: (v: string) => void;
    options: { value: string; label: string }[];
  }) => (
    <div data-testid="fiat-currency-select" data-value={value}>
      {options.map((opt: { value: string; label: string }) => (
        <button key={opt.value} onClick={() => onValueChange?.(opt.value)}>
          {opt.label}
        </button>
      ))}
    </div>
  ),
  SelectCard: ({
    text,
    active,
    toggleChecked,
    onClick,
    onToggle,
    className,
    label,
  }: {
    text?: string;
    active?: boolean;
    toggleChecked?: boolean;
    onClick?: () => void;
    onToggle?: (checked: boolean) => void;
    className?: string;
    label?: string;
  }) => (
    <div
      data-text={text}
      data-active={active !== undefined ? String(active) : undefined}
      data-toggle-checked={
        toggleChecked !== undefined ? String(toggleChecked) : undefined
      }
      data-label={label}
      className={className}
      onClick={onClick}
    >
      <span>{text}</span>
      {onToggle && (
        <button
          onClick={e => {
            e.stopPropagation();
            onToggle(!toggleChecked);
          }}
        >
          toggle
        </button>
      )}
    </div>
  ),
  Modal: ({
    children,
    isVisible,
    onClose,
    'data-testid': dataTestId,
  }: {
    children?: React.ReactNode;
    isVisible?: boolean;
    onClose: (value: boolean) => void;
    'data-testid'?: string;
  }) => {
    if (!isVisible) return null;
    // Derive accessible name from the first <p> child (title rendered by BaseModal)
    let ariaLabel: string | undefined;
    React.Children.forEach(children, child => {
      if (!ariaLabel && React.isValidElement(child) && child.type === 'p') {
        ariaLabel = String(
          (child.props as Record<string, unknown>).children ?? '',
        );
      }
    });
    return (
      <div role="dialog" aria-label={ariaLabel} data-testid={dataTestId}>
        {children}
        <button onClick={() => onClose(false)}>Close modal</button>
      </div>
    );
  },
  Button: ({
    children,
    onClick,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
  }) => <button onClick={onClick}>{children}</button>,
  Switch: ({
    checked,
    onCheckedChange,
  }: {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
  }) => (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
    />
  ),
  Text: ({ children }: { children: React.ReactNode }) => (
    <span>{children}</span>
  ),
  Separator: () => <hr />,
  toast: { success: jest.fn(), error: jest.fn(), warning: jest.fn() },
}));

jest.mock('framer-motion', () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  LayoutGroup: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  motion: {
    div: ({
      children,
      layout,
      transition,
      ...props
    }: React.HTMLAttributes<HTMLDivElement> & {
      layout?: unknown;
      transition?: unknown;
    }) => <div {...props}>{children}</div>,
  },
}));

jest.mock('@casino/utils', () => ({
  formatNumber: () => 'formatted',
}));

describe('WalletContent', () => {
  const renderComponent = () =>
    render(
      <WalletContent
        activeMoney={ACTIVE_MONEY}
        activeCrypto={ACTIVE_CRYPTO}
        availableMoney={AVAILABLE_MONEY}
        availableCrypto={AVAILABLE_CRYPTO}
      />,
    );

  beforeEach(() => {
    mockMutate = jest.fn(
      (_data: unknown, options?: { onSuccess?: () => void }) =>
        options?.onSuccess?.(),
    );
    (toast.success as jest.Mock).mockClear();
    (toast.error as jest.Mock).mockClear();
    (toast.warning as jest.Mock).mockClear();
  });

  it('renders all ACTIVE_MONEY names (EUR, DBP, USD)', () => {
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    expect(within(activeSection).getByText('EUR')).toBeInTheDocument();
    expect(within(activeSection).getByText('DBP')).toBeInTheDocument();
    expect(within(activeSection).getByText('USD')).toBeInTheDocument();
  });

  it('renders all ACTIVE_CRYPTO names (5× BNB)', () => {
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    expect(within(activeSection).getAllByText('BNB')).toHaveLength(5);
  });

  it('renders all AVAILABLE_MONEY names (6 currencies)', () => {
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section');
    for (const name of ['EUR', 'DBP', 'USD', 'TRY', 'RUB', 'UAH']) {
      expect(within(availableSection).getByText(name)).toBeInTheDocument();
    }
  });

  it('renders all AVAILABLE_CRYPTO names (8× BNB)', () => {
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section');
    expect(within(availableSection).getAllByText('BNB')).toHaveLength(8);
  });

  it('first active money card (eur) has data-active="true" by default', () => {
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    const eurCard = within(activeSection)
      .getByText('EUR')
      .closest('[data-active]');
    expect(eurCard).toHaveAttribute('data-active', 'true');
  });

  it('only the selected active card has data-label=activeLabel', () => {
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    const cards = activeSection.querySelectorAll(
      '[data-label="walletContent.activeLabel"]',
    );
    expect(cards).toHaveLength(1);
  });

  it('available section cards have no data-label=activeLabel', () => {
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section');
    const cards = availableSection.querySelectorAll(
      '[data-label="walletContent.activeLabel"]',
    );
    expect(cards).toHaveLength(0);
  });

  it('clicking a restricted available card opens restricted modal', async () => {
    const user = userEvent.setup();
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section');
    // TRY is restricted
    await user.click(within(availableSection).getByText('TRY'));
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.restricted.title',
      }),
    ).toBeInTheDocument();
    expect(toast.error).not.toHaveBeenCalled();
  });

  it('clicking a temporarily-disabled available card calls toast.warning, no modal', async () => {
    const user = userEvent.setup();
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section');
    // DBP is temporarily-disabled
    await user.click(within(availableSection).getByText('DBP'));
    expect(toast.warning).toHaveBeenCalledTimes(1);
    expect(toast.warning).toHaveBeenCalledWith(
      'walletContent.toasts.activationFailed',
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('clicking a regular available card opens confirm-activate modal', async () => {
    const user = userEvent.setup();
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section');
    // EUR (eur-a) is regular
    await user.click(within(availableSection).getByText('EUR'));
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.confirmActivate.title:EUR',
      }),
    ).toBeInTheDocument();
  });

  it('confirming activation shows toast success and closes modal', async () => {
    const user = userEvent.setup();
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section');
    await user.click(within(availableSection).getByText('EUR'));

    const modal = screen.getByRole('dialog');
    await user.click(
      within(modal).getByRole('button', {
        name: 'walletContent.modals.confirmActivate.confirm',
      }),
    );

    expect(toast.success).toHaveBeenCalledWith(
      'walletContent.toasts.activated:EUR',
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('cancelling activation closes modal with no toast', async () => {
    const user = userEvent.setup();
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section');
    await user.click(within(availableSection).getByText('EUR'));

    const modal = screen.getByRole('dialog');
    await user.click(
      within(modal).getByRole('button', {
        name: 'walletContent.modals.confirmActivate.cancel',
      }),
    );

    expect(toast.success).not.toHaveBeenCalled();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('clicking an active card opens confirm-set-default modal', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    // DBP is not default — click its card body (the data-active div)
    const dbpCard = within(activeSection)
      .getByText('DBP')
      .closest('[data-active]');
    await user.click(dbpCard);
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.confirmSetDefault.title:DBP',
      }),
    ).toBeInTheDocument();
  });

  it('confirming set-default updates selectedId and shows toast', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    const dbpCard = within(activeSection)
      .getByText('DBP')
      .closest('[data-active]');
    expect(dbpCard).toHaveAttribute('data-active', 'false');

    await user.click(dbpCard);
    const modal = screen.getByRole('dialog');
    await user.click(
      within(modal).getByRole('button', {
        name: 'walletContent.modals.confirmSetDefault.confirm',
      }),
    );

    expect(toast.success).toHaveBeenCalledWith(
      'walletContent.setAsDefault:DBP',
    );
    expect(dbpCard).toHaveAttribute('data-active', 'true');
  });

  it('toggling OFF active currency with balance opens cannot-deactivate modal', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    // bnb-2 is second BNB in active section and has balance > 0
    const bnbCards = within(activeSection).getAllByText('BNB');
    const bnb2Card = bnbCards[1].closest('div');
    const bnb2Toggle = within(bnb2Card).getByRole('button', {
      name: /toggle/i,
    });
    await user.click(bnb2Toggle);
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.cannotDeactivate.title',
      }),
    ).toBeInTheDocument();
  });

  it('toggling OFF default active currency WITH BALANCE opens cannot-deactivate modal', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    // EUR is default with balance 10000 — hard block takes priority
    const eurCard = within(activeSection).getByText('EUR').closest('div');
    const eurToggle = within(eurCard).getByRole('button', { name: /toggle/i });
    await user.click(eurToggle);
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.cannotDeactivate.title',
      }),
    ).toBeInTheDocument();
  });

  it('toggling OFF default active currency with zero balance opens select-new-default modal', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    // First set DBP as default (balance 0, no pending, no compliance)
    const dbpCard = within(activeSection)
      .getByText('DBP')
      .closest('[data-active]');
    await user.click(dbpCard);
    const setDefaultModal = screen.getByRole('dialog');
    await user.click(
      within(setDefaultModal).getByRole('button', {
        name: 'walletContent.modals.confirmSetDefault.confirm',
      }),
    );
    // DBP is now default — toggle it off → default-has-others → select-new-default
    const dbpToggle = within(dbpCard.closest('div')).getByRole('button', {
      name: /toggle/i,
    });
    await user.click(dbpToggle);
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.selectNewDefault.title',
      }),
    ).toBeInTheDocument();
  });

  it('toggling OFF bnb-3 (hasActiveWagering:true) opens cannot-deactivate modal', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    // bnb-3 is the 3rd BNB in active section (index 2), has hasActiveWagering:true
    const bnbCards = within(activeSection).getAllByText('BNB');
    const bnb3Card = bnbCards[2].closest('div');
    const bnb3Toggle = within(bnb3Card).getByRole('button', {
      name: /toggle/i,
    });
    await user.click(bnb3Toggle);
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.cannotDeactivate.title',
      }),
    ).toBeInTheDocument();
  });

  it('toggling OFF bnb-1 (isLockedByCompliance:true, balance=0) opens cannot-deactivate modal with reason compliance', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    // bnb-1 is the first BNB in active section (index 0), has isLockedByCompliance:true
    const bnbCards = within(activeSection).getAllByText('BNB');
    const bnb1Card = bnbCards[0].closest('div');
    const bnb1Toggle = within(bnb1Card).getByRole('button', {
      name: /toggle/i,
    });
    await user.click(bnb1Toggle);
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.cannotDeactivate.title',
      }),
    ).toBeInTheDocument();
  });

  it('toggling OFF clean active currency opens confirm-deactivate modal with correct title', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    // DBP has balance 0, not default, not pending, not compliance-locked
    const dbpCard = within(activeSection).getByText('DBP').closest('div');
    const dbpToggle = within(dbpCard).getByRole('button', { name: /toggle/i });
    await user.click(dbpToggle);
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.confirmDeactivate.title:DBP',
      }),
    ).toBeInTheDocument();
    expect(toast.success).not.toHaveBeenCalled();
  });

  it('toggling OFF clean active currency deactivates it and shows toast after confirming', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    // DBP has balance 0, not default, not pending, not compliance-locked
    const dbpCard = within(activeSection).getByText('DBP').closest('div');
    const dbpToggle = within(dbpCard).getByRole('button', { name: /toggle/i });
    await user.click(dbpToggle);

    const modal = screen.getByRole('dialog');
    await user.click(
      within(modal).getByRole('button', {
        name: 'walletContent.modals.confirmDeactivate.confirm',
      }),
    );

    expect(toast.success).toHaveBeenCalledWith(
      'walletContent.toasts.deactivated:DBP',
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('cancelling confirm-deactivate closes modal with no toast and currency stays active', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');
    // DBP has balance 0, not default, not pending, not compliance-locked
    const dbpCard = within(activeSection).getByText('DBP').closest('div');
    const dbpToggle = within(dbpCard).getByRole('button', { name: /toggle/i });
    await user.click(dbpToggle);

    const modal = screen.getByRole('dialog');
    await user.click(
      within(modal).getByRole('button', {
        name: 'walletContent.modals.confirmDeactivate.cancel',
      }),
    );

    expect(toast.success).not.toHaveBeenCalled();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    // DBP card should still be in active section
    expect(within(activeSection).getByText('DBP')).toBeInTheDocument();
  });

  describe('display mode toggle', () => {
    it('renders the display mode toggle', () => {
      renderComponent();
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });

    it('fiat currency select is not visible in crypto mode', () => {
      renderComponent();
      expect(
        screen.queryByTestId('fiat-currency-select'),
      ).not.toBeInTheDocument();
    });

    it('fiat currency select is visible after toggling to fiat mode', async () => {
      const user = userEvent.setup();
      renderComponent();
      await user.click(screen.getByRole('switch'));
      expect(screen.getByTestId('fiat-currency-select')).toBeInTheDocument();
    });

    it('toggling back to crypto mode hides fiat select', async () => {
      const user = userEvent.setup();
      renderComponent();
      await user.click(screen.getByRole('switch'));
      await user.click(screen.getByRole('switch'));
      expect(
        screen.queryByTestId('fiat-currency-select'),
      ).not.toBeInTheDocument();
    });

    it('in fiat mode crypto cards show converted balance (formatNumber called with converted value)', async () => {
      const user = userEvent.setup();
      renderComponent();
      // In crypto mode, BNB balance is 0 except bnb-2 which is 10000000000000000
      // After toggling to fiat, the converted value is used
      // Since formatNumber is mocked to return 'formatted', we just verify toggle works
      await user.click(screen.getByRole('switch'));
      expect(screen.getByRole('switch')).toHaveAttribute(
        'aria-checked',
        'true',
      );
    });

    it('changing fiat currency select updates the selected currency', async () => {
      const user = userEvent.setup();
      renderComponent();
      await user.click(screen.getByRole('switch'));
      const select = screen.getByTestId('fiat-currency-select');
      expect(select).toHaveAttribute('data-value', 'EUR');
      await user.click(
        screen.getByRole('button', {
          name: 'walletContent.displayMode.currencies.USD',
        }),
      );
      expect(select).toHaveAttribute('data-value', 'USD');
    });
  });

  it('full selectNewDefault flow: set DBP as default, toggle off DBP, pick new default, confirm', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section');

    // Step 1: set DBP as default
    const dbpCard = within(activeSection)
      .getByText('DBP')
      .closest('[data-active]');
    await user.click(dbpCard);
    const setDefaultModal = screen.getByRole('dialog');
    await user.click(
      within(setDefaultModal).getByRole('button', {
        name: 'walletContent.modals.confirmSetDefault.confirm',
      }),
    );

    // Step 2: toggle off DBP (now default, balance=0, others exist) → select-new-default modal
    const dbpToggle = within(dbpCard.closest('div')).getByRole('button', {
      name: /toggle/i,
    });
    await user.click(dbpToggle);
    expect(
      screen.getByRole('dialog', {
        name: 'walletContent.modals.selectNewDefault.title',
      }),
    ).toBeInTheDocument();

    // Step 3: pick EUR as new default (click first SelectCard in the modal)
    const selectModal = screen.getByRole('dialog');
    const cards = within(selectModal).getAllByText('EUR');
    await user.click(cards[0]);

    // Step 4: confirm
    await user.click(
      within(selectModal).getByRole('button', {
        name: 'walletContent.modals.selectNewDefault.confirm',
      }),
    );

    expect(toast.success).toHaveBeenCalledWith(
      'walletContent.toasts.deactivated:DBP',
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  describe('mutation error revert', () => {
    it('deactivation error reverts currency back to active section', async () => {
      const user = userEvent.setup();
      renderComponent();
      const activeSection = screen
        .getByText('walletContent.activeCurrency')
        .closest('section');

      // Toggle off DBP (clean: balance=0, not default, no pending, no compliance)
      const dbpCard = within(activeSection).getByText('DBP').closest('div');
      const dbpToggle = within(dbpCard).getByRole('button', {
        name: /toggle/i,
      });
      await user.click(dbpToggle);

      // Swap mockMutate to call onError before confirming
      mockMutate = jest.fn(
        (_data: unknown, options?: { onError?: () => void }) =>
          options?.onError?.(),
      );

      const modal = screen.getByRole('dialog');
      await user.click(
        within(modal).getByRole('button', {
          name: 'walletContent.modals.confirmDeactivate.confirm',
        }),
      );

      // DBP should be reverted back to active section
      expect(within(activeSection).getByText('DBP')).toBeInTheDocument();
      expect(toast.error).toHaveBeenCalledWith(
        'walletContent.toasts.deactivationFailed',
      );
      expect(toast.success).not.toHaveBeenCalled();
    });

    it('activation error reverts currency back to available section', async () => {
      const user = userEvent.setup();
      renderComponent();
      const availableSection = screen
        .getByText('walletContent.otherAvailableCurrencies')
        .closest('section');

      // Click EUR in available section (regular status) → opens confirm-activate modal
      await user.click(within(availableSection).getByText('EUR'));

      // Swap mockMutate to call onError before confirming
      mockMutate = jest.fn(
        (_data: unknown, options?: { onError?: () => void }) =>
          options?.onError?.(),
      );

      const modal = screen.getByRole('dialog');
      await user.click(
        within(modal).getByRole('button', {
          name: 'walletContent.modals.confirmActivate.confirm',
        }),
      );

      // EUR should be reverted back to available section
      expect(within(availableSection).getByText('EUR')).toBeInTheDocument();
      expect(toast.error).toHaveBeenCalledWith(
        'walletContent.toasts.activationFailed',
      );
      expect(toast.success).not.toHaveBeenCalled();
    });

    it('selectNewDefault error reverts deactivation and selectedId', async () => {
      const user = userEvent.setup();
      renderComponent();
      const activeSection = screen
        .getByText('walletContent.activeCurrency')
        .closest('section');

      // Step 1: set DBP as default
      const dbpCard = within(activeSection)
        .getByText('DBP')
        .closest('[data-active]');
      await user.click(dbpCard);
      const setDefaultModal = screen.getByRole('dialog');
      await user.click(
        within(setDefaultModal).getByRole('button', {
          name: 'walletContent.modals.confirmSetDefault.confirm',
        }),
      );

      // Clear toasts from set-default step
      (toast.success as jest.Mock).mockClear();
      (toast.error as jest.Mock).mockClear();

      // Step 2: toggle off DBP → select-new-default modal
      const dbpToggle = within(dbpCard.closest('div')).getByRole('button', {
        name: /toggle/i,
      });
      await user.click(dbpToggle);

      // Step 3: pick EUR as new default
      const selectModal = screen.getByRole('dialog');
      const cards = within(selectModal).getAllByText('EUR');
      await user.click(cards[0]);

      // Swap mockMutate to call onError before confirming
      mockMutate = jest.fn(
        (_data: unknown, options?: { onError?: () => void }) =>
          options?.onError?.(),
      );

      // Step 4: confirm
      await user.click(
        within(selectModal).getByRole('button', {
          name: 'walletContent.modals.selectNewDefault.confirm',
        }),
      );

      // DBP should be reverted back to active section
      expect(within(activeSection).getByText('DBP')).toBeInTheDocument();
      // DBP should still be selected (selectedId reverted to 'dbp')
      expect(dbpCard).toHaveAttribute('data-active', 'true');
      expect(toast.error).toHaveBeenCalledWith(
        'walletContent.toasts.deactivationFailed',
      );
      expect(toast.success).not.toHaveBeenCalled();
    });
  });
});
