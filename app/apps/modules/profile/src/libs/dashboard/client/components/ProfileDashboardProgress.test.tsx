import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileDashboardProgress from './ProfileDashboardProgress';
import { useIsDesktop } from '@rush88/hooks';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, opts: any) => opts?.defaultValue || key,
  }),
}));

jest.mock('@rush88/hooks', () => ({
  useIsDesktop: jest.fn(),
}));

jest.mock('../../shared', () => ({
  getRankTheme: jest.fn(() => ({
    progressSegmentBorderColor: 'border-color',
    progressBarGradient: 'bg-gradient',
    progressBorderColor: 'border-color-wrapper',
  })),
}));

jest.mock('@rush88/ui', () => ({
  Text: ({ children, ...props }: any) => <span {...props}>{children}</span>,
}));

describe('ProfileDashboardProgress', () => {
  const defaultProps = {
    userName: 'John Doe',
    currentLevel: 3,
    nextLevel: 4,
    currentXP: 50,
    requiredXP: 100,
    userRank: undefined,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders user name', () => {
    (useIsDesktop as jest.Mock).mockReturnValue(true);
    render(<ProfileDashboardProgress {...defaultProps} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('renders desktop view with segments', () => {
    (useIsDesktop as jest.Mock).mockReturnValue(true);

    const { container } = render(
      <ProfileDashboardProgress {...defaultProps} />,
    );

    const segments = container.querySelectorAll('div.bg-gradient');
    expect(segments.length).toBeGreaterThan(0);

    const totalSegments = 38;
    const expectedActive = Math.floor(
      (defaultProps.currentXP / defaultProps.requiredXP) * totalSegments,
    );
    expect(segments.length).toBe(expectedActive);
  });

  it('displays currentXP / requiredXP text', () => {
    (useIsDesktop as jest.Mock).mockReturnValue(true);

    render(<ProfileDashboardProgress {...defaultProps} />);
    expect(screen.getByText('50')).toBeInTheDocument();
    expect(screen.getByText('/ 100 XP')).toBeInTheDocument();
  });
});
