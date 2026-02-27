import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { WalletContent } from './WalletContent';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

jest.mock('@rush88/ui', () => ({
  SelectCard: ({
    text,
    active,
    toggleChecked,
    onClick,
    onToggle,
  }: {
    text?: string;
    active?: boolean;
    toggleChecked?: boolean;
    onClick?: () => void;
    onToggle?: (checked: boolean) => void;
  }) => (
    <div
      data-text={text}
      data-active={active !== undefined ? String(active) : undefined}
      data-toggle-checked={
        toggleChecked !== undefined ? String(toggleChecked) : undefined
      }
      onClick={onClick}
    >
      {text}
      {onToggle && (
        <button onClick={() => onToggle(!toggleChecked)}>toggle</button>
      )}
    </div>
  ),
  Text: ({ children }: { children: React.ReactNode }) => (
    <span>{children}</span>
  ),
  Separator: () => <hr />,
}));

jest.mock('@rush88/utils', () => ({
  formatNumber: () => 'formatted',
}));

describe('WalletContent', () => {
  const renderComponent = () => render(<WalletContent locale="en" />);

  it('renders all ACTIVE_MONEY names (EUR, DBP, USD)', () => {
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section')!;
    expect(within(activeSection).getByText('EUR')).toBeInTheDocument();
    expect(within(activeSection).getByText('DBP')).toBeInTheDocument();
    expect(within(activeSection).getByText('USD')).toBeInTheDocument();
  });

  it('renders all ACTIVE_CRYPTO names (5× BNB)', () => {
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section')!;
    expect(within(activeSection).getAllByText('BNB')).toHaveLength(5);
  });

  it('renders all AVAILABLE_MONEY names (6 currencies)', () => {
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section')!;
    for (const name of ['EUR', 'DBP', 'USD', 'TRY', 'RUB', 'UAH']) {
      expect(within(availableSection).getByText(name)).toBeInTheDocument();
    }
  });

  it('renders all AVAILABLE_CRYPTO names (8× BNB)', () => {
    renderComponent();
    const availableSection = screen
      .getByText('walletContent.otherAvailableCurrencies')
      .closest('section')!;
    expect(within(availableSection).getAllByText('BNB')).toHaveLength(8);
  });

  it('first active money card (eur) has data-active="true" by default', () => {
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section')!;
    const eurCard = within(activeSection)
      .getByText('EUR')
      .closest('[data-active]');
    expect(eurCard).toHaveAttribute('data-active', 'true');
  });

  it('clicking a different active card updates selection (eur → dbp)', async () => {
    const user = userEvent.setup();
    renderComponent();
    const activeSection = screen
      .getByText('walletContent.activeCurrency')
      .closest('section')!;
    const dbpCard = within(activeSection)
      .getByText('DBP')
      .closest('[data-active]')!;
    expect(dbpCard).toHaveAttribute('data-active', 'false');

    await user.click(dbpCard);

    expect(dbpCard).toHaveAttribute('data-active', 'true');
    const eurCard = within(activeSection)
      .getByText('EUR')
      .closest('[data-active]');
    expect(eurCard).toHaveAttribute('data-active', 'false');
  });

  it('available currencies with isEnabled: true start with data-toggle-checked="true"', () => {
    renderComponent();
    const toggleButtons = screen.getAllByRole('button', { name: /toggle/i });
    const enabledCards = toggleButtons.filter(
      btn =>
        btn
          .closest('[data-toggle-checked]')
          ?.getAttribute('data-toggle-checked') === 'true',
    );
    // 3 money (eur-a, usd-a, rub-a) + 4 crypto (bnb-a1, bnb-a3, bnb-a5, bnb-a7) = 7
    expect(enabledCards).toHaveLength(7);
  });

  it('available currencies with isEnabled: false start with data-toggle-checked="false"', () => {
    renderComponent();
    const toggleButtons = screen.getAllByRole('button', { name: /toggle/i });
    const disabledCards = toggleButtons.filter(
      btn =>
        btn
          .closest('[data-toggle-checked]')
          ?.getAttribute('data-toggle-checked') === 'false',
    );
    // 3 money (dbp-a, try-a, uah-a) + 4 crypto (bnb-a2, bnb-a4, bnb-a6, bnb-a8) = 7
    expect(disabledCards).toHaveLength(7);
  });

  it('toggling an available currency flips its data-toggle-checked', async () => {
    const user = userEvent.setup();
    renderComponent();
    // First toggle button belongs to eur-a (isEnabled: true → "true")
    const toggleButtons = screen.getAllByRole('button', { name: /toggle/i });
    const cardContainer = toggleButtons[0].closest('[data-toggle-checked]');
    expect(cardContainer).toHaveAttribute('data-toggle-checked', 'true');

    await user.click(toggleButtons[0]);

    expect(cardContainer).toHaveAttribute('data-toggle-checked', 'false');
  });
});
