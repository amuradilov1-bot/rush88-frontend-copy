import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileDashboardStatistic from './ProfileDashboardStatistic';

jest.mock('next-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, opts: any) => opts?.defaultValue || key,
  }),
}));

jest.mock('./ProfileDashboardInfoBlock', () => ({
  __esModule: true,
  default: ({ title, children }: any) => (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  ),
}));

jest.mock('@casino/ui', () => ({
  StatisticTile: ({
    title,
    description,
    highlighted,
    descriptionClassName,
  }: any) => (
    <div data-testid="statistic-tile">
      <span>{title}</span>
      <span>{description}</span>
      {highlighted && (
        <span data-testid="highlighted" className={descriptionClassName}></span>
      )}
    </div>
  ),
}));

describe('ProfileDashboardStatistic', () => {
  const props = {
    bets: 10,
    wagered: 200,
    wins: 5,
  };

  it('renders all statistics correctly', () => {
    render(<ProfileDashboardStatistic {...props} />);

    expect(screen.getByText('Statistics')).toBeInTheDocument();

    const tiles = screen.getAllByTestId('statistic-tile');
    expect(tiles).toHaveLength(3);

    expect(screen.getByText('Total bets')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();

    expect(screen.getByText('Total Wagered')).toBeInTheDocument();
    expect(screen.getByText('200')).toBeInTheDocument();

    expect(screen.getByText('Total Wins')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();

    const highlighted = screen.getByTestId('highlighted');
    expect(highlighted).toBeInTheDocument();
    expect(highlighted).toHaveClass('text-primary-250');
  });
});
