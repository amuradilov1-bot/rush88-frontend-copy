import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileDashboardBonuses from './ProfileDashboardBonuses';

jest.mock('next-i18next', () => ({
  useTranslation: () => ({
    t: (_key: string, opts: any) => opts?.defaultValue || _key,
  }),
}));

jest.mock('next/link', () => {
  const MockLink = ({ children, href }: any) => <a href={href}>{children}</a>;

  MockLink.displayName = 'MockLink';

  return MockLink;
});

jest.mock('@casino/ui', () => ({
  StatisticTile: ({ title, description, rightPart }: any) => (
    <div>
      <div>{title}</div>
      <div>{description}</div>
      {rightPart}
    </div>
  ),
}));

jest.mock('./ProfileDashboardInfoBlock', () => {
  const MockProfileDashboardInfoBlock = ({ title, children }: any) => (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  );

  MockProfileDashboardInfoBlock.displayName = 'MockProfileDashboardInfoBlock';

  return MockProfileDashboardInfoBlock;
});

describe('ProfileDashboardBonuses', () => {
  it('renders bonuses block title', () => {
    render(<ProfileDashboardBonuses freeSpins={10} coins={20} codes={3} />);

    expect(screen.getByText('Bonuses')).toBeInTheDocument();
  });

  it('renders free spins value', () => {
    render(<ProfileDashboardBonuses freeSpins={10} coins={20} codes={3} />);

    expect(screen.getByText('Free Spins')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('renders coins value', () => {
    render(<ProfileDashboardBonuses freeSpins={10} coins={20} codes={3} />);

    expect(screen.getByText('Rush88 Coins')).toBeInTheDocument();
    expect(screen.getByText('20')).toBeInTheDocument();
  });

  it('renders promo codes value', () => {
    render(<ProfileDashboardBonuses freeSpins={10} coins={20} codes={3} />);

    expect(screen.getByText('Active Promo Codes')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders bonus store link', () => {
    render(<ProfileDashboardBonuses freeSpins={10} coins={20} codes={3} />);

    const link = screen.getByRole('link', { name: 'Bonus Store' });

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/bonus-store');
  });
});
