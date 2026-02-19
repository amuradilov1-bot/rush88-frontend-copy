'use client';

import Link from 'next/link';
import { StatisticTile } from '@rush88/ui';

import SlotIcon from 'public/images/slot-icon.svg';
import CoinIcon from 'public/images/coin-icon.svg';
import TicketIcon from 'public/images/ticket-icon.svg';
import ProfileDashboardInfoBlock from './ProfileDashboardInfoBlock';
import { useTranslation } from 'next-i18next';

type ProfileDashboardBonusesProps = {
  freeSpins: number | string;
  coins: number | string;
  codes: number | string;
};

const ProfileDashboardBonuses = ({
  freeSpins,
  coins,
  codes,
}: ProfileDashboardBonusesProps) => {
  const { t } = useTranslation('common');

  return (
    <ProfileDashboardInfoBlock
      title={t('profile.dashboard.bonuses', { defaultValue: 'Bonuses' })}
    >
      <StatisticTile
        className="order-1"
        title={t('profile.dashboard.spins', { defaultValue: 'Free Spins' })}
        description={freeSpins}
        icon={<img src={SlotIcon.src} alt="Slot" />}
      />
      <StatisticTile
        className="order-2 min-w-full lg:order-1 lg:min-w-auto"
        title={t('profile.dashboard.coins', { defaultValue: 'Rush88 Coins' })}
        description={coins}
        icon={<img src={CoinIcon.src} alt="Coin" />}
        rightPart={
          <Link
            href={'/bonus-store'}
            className="bg-gradient-form-150-reverse text-body-xs max-w-20 rounded-md px-5 py-1.5 text-center font-semibold text-white/67"
          >
            {t('profile.dashboard.store', { defaultValue: 'Bonus Store' })}
          </Link>
        }
      />
      <StatisticTile
        className="order-1"
        title={t('profile.dashboard.codes', {
          defaultValue: 'Active Promo Codes',
        })}
        description={codes}
        icon={<img src={TicketIcon.src} alt="Promo" />}
      />
    </ProfileDashboardInfoBlock>
  );
};

export default ProfileDashboardBonuses;
