import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileDashboardInfoBlock from './ProfileDashboardInfoBlock';

jest.mock('@rush88/ui', () => ({
  Text: ({ children }: any) => <span>{children}</span>,
}));

describe('ProfileDashboardInfoBlock', () => {
  it('renders title when provided', () => {
    render(
      <ProfileDashboardInfoBlock title="Bonuses">
        <div>Child</div>
      </ProfileDashboardInfoBlock>,
    );

    expect(screen.getByText('Bonuses')).toBeInTheDocument();
  });

  it('does not render title when not provided', () => {
    render(
      <ProfileDashboardInfoBlock>
        <div>Child</div>
      </ProfileDashboardInfoBlock>,
    );

    expect(screen.queryByText('Bonuses')).not.toBeInTheDocument();
  });
});
