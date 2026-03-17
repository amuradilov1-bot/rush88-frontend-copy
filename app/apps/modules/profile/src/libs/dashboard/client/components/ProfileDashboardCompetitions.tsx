'use client';

import ProfileDashboardInfoBlock from './ProfileDashboardInfoBlock';

import CupIcon from 'public/images/cup-icon.svg';
import SevensIcon from 'public/images/777.svg';
import FlashIcon from 'public/images/flash-icon.svg';
import { StatisticTile } from '@casino/ui';
import { useTranslation } from 'next-i18next';

type ProfileDashboardCompetitionsProps = {
  tournaments: number | string;
  jackpots: number | string;
  live: number | string;
};

const ProfileDashboardCompetitions = ({
  tournaments,
  jackpots,
  live,
}: ProfileDashboardCompetitionsProps) => {
  const { t } = useTranslation('common');

  return (
    <ProfileDashboardInfoBlock
      title={t('profile.dashboard.competitions', {
        defaultValue: 'Competitions',
      })}
    >
      <StatisticTile
        title={t('profile.dashboard.tournaments', {
          defaultValue: 'Tournaments',
        })}
        description={tournaments}
        icon={<img src={CupIcon.src} alt="Cup" />}
      />
      <StatisticTile
        title={t('profile.dashboard.jackpots', { defaultValue: 'Jackpots' })}
        description={jackpots}
        icon={<img src={SevensIcon.src} alt="Jackpots" />}
      />
      <StatisticTile
        className="min-w-full lg:min-w-auto"
        title={t('profile.dashboard.live', { defaultValue: 'Live Wire' })}
        description={live}
        icon={<img src={FlashIcon.src} alt="Live" />}
      />
    </ProfileDashboardInfoBlock>
  );
};

export default ProfileDashboardCompetitions;
