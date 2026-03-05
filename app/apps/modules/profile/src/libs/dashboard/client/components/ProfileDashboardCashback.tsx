'use client';

import { StatisticTile } from '@rush88/ui';
import Image from 'next/image';
import ProfileDashboardInfoBlock from './ProfileDashboardInfoBlock';

import MainCoin from 'public/images/coin.png';
import GrowArrow from 'public/images/GrowArrow.svg';
import ClockIcon from 'public/images/clock-icon.svg';
import CashbackIcon from 'public/images/cashback-icon.svg';
import { useTranslation } from 'next-i18next';

type ProfileDashboardCashbackProps = {
  currentCashbackRate: number | string;
  nextLevel: number | string;
  cashbackAmount: number | string;
  nextLevelCashbackRate: number | string;
};

const ProfileDashboardCashback = ({
  currentCashbackRate,
  nextLevel,
  cashbackAmount,
  nextLevelCashbackRate,
}: ProfileDashboardCashbackProps) => {
  const { t } = useTranslation('common');

  return (
    <ProfileDashboardInfoBlock
      title={t('profile.dashboard.cashback', { defaultValue: 'Cashback' })}
    >
      <>
        <StatisticTile highlighted className="min-w-full lg:min-w-auto">
          <Image src={MainCoin.src} alt="Coin" width={50} height={50} />
          <div className="ml-2 grow">
            <p className="text-body-xs lg:text-body-md flex justify-between leading-none font-semibold text-white/67 md:text-white">
              {t('profile.dashboard.rate', { defaultValue: 'Cashback rate' })}{' '}
              <span className="text-body-xs lg:text-body-sm">
                {t('profile.dashboard.level', { defaultValue: 'Level' })}{' '}
                {nextLevel}
              </span>
            </p>
            <div className="text-body-lg mt-1 flex justify-between leading-none font-bold lg:mt-2 lg:text-xl">
              <span className="text-primary-250 mr-auto">
                {currentCashbackRate}%
              </span>
              <img src={GrowArrow.src} alt="Grow" className="w-5 lg:w-8" />
              <span className="text-secondary-150 ml-7">
                {nextLevelCashbackRate}%
              </span>
            </div>
          </div>
        </StatisticTile>
        <StatisticTile
          description={t('profile.dashboard.cashback_amount', {
            defaultValue: 'Cashback Amount',
          })}
          descriptionClassName="text-body-xs md:text-body-md text-white/67 md:text-white font-medium"
          icon={<img src={CashbackIcon.src} alt="Cashback" />}
          rightPart={
            <p className="text-primary-250 text-body-xs font-bold md:text-xl">
              {cashbackAmount}$
            </p>
          }
        />
        <StatisticTile
          description={t('profile.dashboard.payout', {
            defaultValue: 'Cashback Payout',
          })}
          descriptionClassName="text-body-xs md:text-body-md text-white/67 md:text-white font-medium"
          icon={<img src={ClockIcon.src} alt="Clock" />}
          rightPart={
            <p className="text-primary-250 text-xl font-bold">TIMER</p>
          }
        />
      </>
    </ProfileDashboardInfoBlock>
  );
};

export default ProfileDashboardCashback;
