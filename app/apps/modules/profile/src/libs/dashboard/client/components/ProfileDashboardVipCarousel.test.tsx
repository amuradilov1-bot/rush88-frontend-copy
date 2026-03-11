import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileDashboardVipCarousel from './ProfileDashboardVipCarousel';
import { VipLevel } from '@/libs/dashboard/shared';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, opts: any) => opts?.defaultValue || key,
  }),
}));

jest.mock('@/libs/dashboard/client/components/ProfileDashboardVipCard', () => ({
  __esModule: true,
  default: ({ item }: any) => <div>{item.name}</div>,
}));

jest.mock('@/libs/dashboard/client/components/SwiperArrow', () => ({
  __esModule: true,
  default: ({ ariaLabel }: any) => <button aria-label={ariaLabel} />,
}));

jest.mock('./ProfileDashboardBlockTitle', () => ({
  __esModule: true,
  default: ({ text }: any) => <h2>{text}</h2>,
}));

const itemsMock: VipLevel[] = [
  { id: '1', name: 'Bronze' },
  { id: '2', name: 'Silver' },
  { id: '3', name: 'Gold' },
];

describe('ProfileDashboardVipCarousel', () => {
  it('renders block title', () => {
    render(
      <ProfileDashboardVipCarousel
        items={itemsMock}
        userLevel={2}
        currentXP={150}
        requiredXP={500}
      />,
    );

    expect(screen.getByText('VIP Levels')).toBeInTheDocument();
  });

  it('renders all vip cards', () => {
    render(
      <ProfileDashboardVipCarousel
        items={itemsMock}
        userLevel={2}
        currentXP={150}
        requiredXP={500}
      />,
    );

    expect(screen.getByText('Bronze')).toBeInTheDocument();
    expect(screen.getByText('Silver')).toBeInTheDocument();
    expect(screen.getByText('Gold')).toBeInTheDocument();
  });

  it('renders swiper arrows', () => {
    render(
      <ProfileDashboardVipCarousel
        items={itemsMock}
        userLevel={2}
        currentXP={150}
        requiredXP={500}
      />,
    );

    expect(screen.getByLabelText('Backward')).toBeInTheDocument();
    expect(screen.getByLabelText('Forward')).toBeInTheDocument();
  });
});
