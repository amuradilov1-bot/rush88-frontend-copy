'use client';

import ProfileDashboardInfoBlock from './ProfileDashboardInfoBlock';
import { StatisticTile } from '@rush88/ui';
import { useTranslation } from 'next-i18next';

type ProfileDashboardStatisticProps = {
  bets: number | string;
  wagered: number | string;
  wins: number | string;
};

const ProfileDashboardStatistic = ({
  bets,
  wagered,
  wins,
}: ProfileDashboardStatisticProps) => {
  const { t } = useTranslation('common');

  return (
    <>
      <ProfileDashboardInfoBlock
        title={t('profile.dashboard.statistics', {
          defaultValue: 'Statistics',
        })}
      >
        <>
          <StatisticTile
            title={t('profile.dashboard.bets', { defaultValue: 'Total bets' })}
            description={bets}
          />
          <StatisticTile
            title={t('profile.dashboard.wagered', {
              defaultValue: 'Total Wagered',
            })}
            description={wagered}
          />
          <StatisticTile
            title={t('profile.dashboard.wins', { defaultValue: 'Total Wins' })}
            description={wins}
            highlighted
            descriptionClassName={'text-primary-250'}
          />
        </>
      </ProfileDashboardInfoBlock>
    </>
  );
};

export default ProfileDashboardStatistic;
