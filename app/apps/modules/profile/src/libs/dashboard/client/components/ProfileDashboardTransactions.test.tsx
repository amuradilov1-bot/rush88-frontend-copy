import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import ProfileDashboardTransactions from './ProfileDashboardTransactions';
import { Transaction } from '../../shared';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, opts: any) => opts?.defaultValue || key,
  }),
}));

jest.mock('@rush88/ui', () => ({
  Button: ({ children, ...props }: any) => (
    <button {...props}>{children}</button>
  ),
  Table: {
    Root: ({ children, ...props }: any) => <table {...props}>{children}</table>,
    Header: ({ children }: any) => <thead>{children}</thead>,
    Body: ({ children }: any) => <tbody>{children}</tbody>,
    Row: ({ children, ...props }: any) => <tr {...props}>{children}</tr>,
    Head: ({ children, ...props }: any) => <th {...props}>{children}</th>,
    Cell: ({ children, ...props }: any) => <td {...props}>{children}</td>,
  },
}));

const transactionsMock: Transaction[] = Array.from({ length: 10 }).map(
  (_, i) => ({
    id: `${i}`,
    action: `Action ${i}`,
    amount: i * 10,
    currency: 'USD',
    status: i % 2 === 0 ? 'success' : 'pending',
    date: `2023-03-${i + 1}`,
  }),
);

describe('ProfileDashboardTransactions', () => {
  it('renders default visible rows', () => {
    render(
      <ProfileDashboardTransactions
        transactions={transactionsMock}
        defaultVisibleRows={5}
      />,
    );
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(1 + 5);
  });

  it('renders "Show more" button if transactions exceed defaultVisibleRows', () => {
    render(
      <ProfileDashboardTransactions
        transactions={transactionsMock}
        defaultVisibleRows={5}
      />,
    );
    const showMoreButton = screen.getByRole('button', { name: 'Show more' });
    expect(showMoreButton).toBeInTheDocument();
  });

  it('loads more rows when clicking "Show more"', () => {
    render(
      <ProfileDashboardTransactions
        transactions={transactionsMock}
        defaultVisibleRows={5}
        step={3}
      />,
    );
    const showMoreButton = screen.getByRole('button', { name: 'Show more' });

    fireEvent.click(showMoreButton);

    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(1 + 8);
  });

  it('shows "Show less" button after loading all rows', () => {
    render(
      <ProfileDashboardTransactions
        transactions={transactionsMock}
        defaultVisibleRows={5}
        step={5}
      />,
    );
    const showMoreButton = screen.getByRole('button', { name: 'Show more' });
    fireEvent.click(showMoreButton);

    const showLessButton = screen.getByRole('button', { name: 'Show less' });
    expect(showLessButton).toBeInTheDocument();
  });

  it('resets visible rows when clicking "Show less"', () => {
    render(
      <ProfileDashboardTransactions
        transactions={transactionsMock}
        defaultVisibleRows={5}
        step={5}
      />,
    );
    const showMoreButton = screen.getByRole('button', { name: 'Show more' });
    fireEvent.click(showMoreButton);

    const showLessButton = screen.getByRole('button', { name: 'Show less' });
    fireEvent.click(showLessButton);

    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(1 + 5);
  });
});
