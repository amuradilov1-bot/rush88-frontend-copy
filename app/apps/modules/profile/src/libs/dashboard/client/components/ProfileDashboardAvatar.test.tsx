import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileDashboardAvatar from './ProfileDashboardAvatar';
import { UserRank } from '../../shared';
import * as sharedModule from '../../shared';
jest.mock('../../shared', () => {
  const original = jest.requireActual('../../shared');
  return { ...original, getRankTheme: jest.fn() };
});
describe('ProfileDashboardAvatar', () => {
  const userId = 'testUser';
  beforeEach(() => {
    (sharedModule.getRankTheme as jest.Mock).mockReturnValue({
      userBorderColor: 'border-red-500',
    });
  });
  it('renders userId text', () => {
    render(
      <ProfileDashboardAvatar userId={userId} userRank={UserRank.BRONZE} />,
    );
    expect(screen.getByText(userId)).toBeInTheDocument();
  });
});
