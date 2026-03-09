import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { SelectNewDefaultCurrencyModal } from './SelectNewDefaultCurrencyModal';
import { CurrencyGroup } from '@/libs/wallet/shared/types';
import type { ActiveCurrencyMock } from '@/libs/wallet/shared/types';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { resolvedLanguage: 'en' },
  }),
}));

jest.mock('@rush88/ui', () => ({
  SelectCard: ({
    text,
    active,
    onClick,
  }: {
    text?: string;
    active?: boolean;
    onClick?: () => void;
  }) => (
    <div
      data-testid="select-card"
      data-active={active !== undefined ? String(active) : undefined}
      onClick={onClick}
    >
      {text}
    </div>
  ),
  Button: ({
    children,
    onClick,
    disabled,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
  }) => (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  ),
}));

jest.mock('@rush88/utils', () => ({
  formatNumber: () => 'formatted',
}));

jest.mock('./hooks', () => ({
  useStableModalValue: (
    _isVisible: boolean,
    value: unknown,
    fallback: unknown,
  ) => (value !== undefined ? value : fallback),
}));

jest.mock('./BaseModal', () => ({
  BaseModal: ({
    title,
    children,
  }: {
    title: string;
    children?: React.ReactNode;
  }) => (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  ),
}));

const mockCurrencies: ActiveCurrencyMock[] = [
  {
    id: 'eur',
    name: 'EUR',
    icon: '🇪🇺',
    balance: 0,
    group: CurrencyGroup.money,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
  {
    id: 'dbp',
    name: 'DBP',
    icon: '🏴',
    balance: 0,
    group: CurrencyGroup.money,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
];

describe('SelectNewDefaultCurrencyModal', () => {
  const baseProps = {
    isVisible: true,
    closeModal: jest.fn(),
    newDefaultId: null as string | null,
    handleSelectNewDefaultId: jest.fn(),
    handleConfirmSelectNewDefault: jest.fn(),
    otherActives: mockCurrencies,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders title from i18n', () => {
    render(<SelectNewDefaultCurrencyModal {...baseProps} />);
    expect(
      screen.getByText('walletContent.modals.selectNewDefault.title'),
    ).toBeInTheDocument();
  });

  it('renders one SelectCard per currency in otherActives', () => {
    render(<SelectNewDefaultCurrencyModal {...baseProps} />);
    expect(screen.getAllByTestId('select-card')).toHaveLength(2);
  });

  it('renders no cards when otherActives is empty', () => {
    render(<SelectNewDefaultCurrencyModal {...baseProps} otherActives={[]} />);
    expect(screen.queryAllByTestId('select-card')).toHaveLength(0);
  });

  it('clicking a card calls handleSelectNewDefaultId with correct id', async () => {
    const handleSelectNewDefaultId = jest.fn();
    const user = userEvent.setup();
    render(
      <SelectNewDefaultCurrencyModal
        {...baseProps}
        handleSelectNewDefaultId={handleSelectNewDefaultId}
      />,
    );
    await user.click(screen.getByText('EUR'));
    expect(handleSelectNewDefaultId).toHaveBeenCalledWith('eur');
  });

  it('card with id matching newDefaultId has data-active="true"', () => {
    render(<SelectNewDefaultCurrencyModal {...baseProps} newDefaultId="eur" />);
    const cards = screen.getAllByTestId('select-card');
    const eurCard = cards.find(c => c.textContent === 'EUR');
    const dbpCard = cards.find(c => c.textContent === 'DBP');
    expect(eurCard).toHaveAttribute('data-active', 'true');
    expect(dbpCard).toHaveAttribute('data-active', 'false');
  });

  it('confirm button is disabled when newDefaultId is null', () => {
    render(
      <SelectNewDefaultCurrencyModal {...baseProps} newDefaultId={null} />,
    );
    expect(
      screen.getByRole('button', {
        name: 'walletContent.modals.selectNewDefault.confirm',
      }),
    ).toBeDisabled();
  });

  it('confirm button is not disabled when newDefaultId is set', () => {
    render(<SelectNewDefaultCurrencyModal {...baseProps} newDefaultId="eur" />);
    expect(
      screen.getByRole('button', {
        name: 'walletContent.modals.selectNewDefault.confirm',
      }),
    ).not.toBeDisabled();
  });

  it('clicking confirm calls handleConfirmSelectNewDefault with newDefaultId', async () => {
    const handleConfirmSelectNewDefault = jest.fn();
    const user = userEvent.setup();
    render(
      <SelectNewDefaultCurrencyModal
        {...baseProps}
        newDefaultId="eur"
        handleConfirmSelectNewDefault={handleConfirmSelectNewDefault}
      />,
    );
    await user.click(
      screen.getByRole('button', {
        name: 'walletContent.modals.selectNewDefault.confirm',
      }),
    );
    expect(handleConfirmSelectNewDefault).toHaveBeenCalled();
  });

  it('clicking cancel calls closeModal', async () => {
    const closeModal = jest.fn();
    const user = userEvent.setup();
    render(
      <SelectNewDefaultCurrencyModal {...baseProps} closeModal={closeModal} />,
    );
    await user.click(
      screen.getByRole('button', {
        name: 'walletContent.modals.selectNewDefault.cancel',
      }),
    );
    expect(closeModal).toHaveBeenCalledTimes(1);
  });
});
