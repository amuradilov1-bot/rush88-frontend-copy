import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileDashboardVipCard from './ProfileDashboardVipCard';
import { VipLevel } from '@/libs/dashboard/shared';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, opts: any) => opts?.defaultValue || key,
  }),
}));

jest.mock('@casino/ui', () => ({
  Button: ({ children, ...props }: any) => (
    <button {...props}>{children}</button>
  ),
  Text: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  Checked: () => <span data-testid="checked" />,
  LockIcon: (props: any) => <span data-testid="lock-icon" {...props} />,
}));

jest.mock('./RankDecorator', () => ({
  __esModule: true,
  default: ({ title }: any) => <div>{title}</div>,
}));

const vipItemMock: VipLevel = {
  id: '1',
  level: 2,
  claimed: false,
  bonuses: [
    {
      id: 'b1',
      name: 'Bonus 1',
      image: '/bonus1.avif',
      imageFallback: '/bonus1.png',
    },
    {
      id: 'b2',
      name: 'Bonus 2',
      image: '/bonus2.avif',
      imageFallback: '/bonus2.png',
    },
  ],
  rank: 'warrior',
  rankLevel: 1,
};

describe('ProfileDashboardVipCard', () => {
  it('renders level text', () => {
    render(
      <ProfileDashboardVipCard
        item={vipItemMock}
        userLevel={1}
        currentXP={50}
        requiredXP={100}
        isLast={false}
      />,
    );

    expect(screen.getByText('Level 2')).toBeInTheDocument();
  });

  it('renders bonuses images and names', () => {
    render(
      <ProfileDashboardVipCard
        item={vipItemMock}
        userLevel={1}
        currentXP={50}
        requiredXP={100}
        isLast={false}
      />,
    );

    expect(screen.getByAltText('Bonus 1')).toBeInTheDocument();
    expect(screen.getByAltText('Bonus 2')).toBeInTheDocument();
    expect(screen.getByText('Bonus 1')).toBeInTheDocument();
    expect(screen.getByText('Bonus 2')).toBeInTheDocument();
  });

  it('renders Claim button when level is claimable', () => {
    const claimableItem = { ...vipItemMock, level: 1 };
    render(
      <ProfileDashboardVipCard
        item={claimableItem}
        userLevel={1}
        currentXP={50}
        requiredXP={100}
        isLast={false}
      />,
    );

    expect(screen.getByRole('button', { name: 'Claim' })).toBeInTheDocument();
  });

  it('renders lock icon when level is higher than userLevel', () => {
    const lockedItem = { ...vipItemMock, level: 5 };
    render(
      <ProfileDashboardVipCard
        item={lockedItem}
        userLevel={2}
        currentXP={50}
        requiredXP={100}
        isLast={false}
      />,
    );

    expect(screen.getByTestId('lock-icon')).toBeInTheDocument();
  });

  it('renders RankDecorator when rankLevel is 1', () => {
    render(
      <ProfileDashboardVipCard
        item={vipItemMock}
        userLevel={1}
        currentXP={50}
        requiredXP={100}
        isLast={false}
      />,
    );

    expect(screen.getByText('warrior')).toBeInTheDocument();
  });
});
