import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileDashboardBlockTitle from './ProfileDashboardBlockTitle';
import { StarIcon } from '@casino/ui';
describe('ProfileDashboardBlockTitle', () => {
  it('renders text when provided', () => {
    render(<ProfileDashboardBlockTitle text="Dashboard" />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });
  it('renders icon when provided', () => {
    render(
      <ProfileDashboardBlockTitle
        icon={<StarIcon data-testid="star-icon" />}
      />,
    );
    const icon = screen.getByTestId('star-icon');
    expect(icon).toBeInTheDocument();
  });
  it('renders both icon and text together', () => {
    render(
      <ProfileDashboardBlockTitle
        icon={<StarIcon data-testid="star-icon" />}
        text="Dashboard"
      />,
    );
    const icon = screen.getByTestId('star-icon');
    const text = screen.getByText('Dashboard');
    expect(icon).toBeInTheDocument();
    expect(text).toBeInTheDocument();
  });
});
