'use client';

import { StatisticTile, Text } from '@casino/ui';
import Image from 'next/image';
import ProfileDashboardInfoBlock from './ProfileDashboardInfoBlock';

import MainCoin from 'public/images/coin.png';
import GrowArrow from 'public/images/GrowArrow.svg';
import ClockIcon from 'public/images/clock-icon.svg';
import CashbackIcon from 'public/images/cashback-icon.svg';
import { useTranslation } from 'next-i18next';
import clsx from 'clsx';

type ProfileDashboardCashbackProps = {
  currentCashbackRate: number | string;
  nextLevel: number | string;
  cashbackAmount: number | string;
  nextLevelCashbackRate: number | string;
  currentXp: number;
};

const ProfileDashboardCashback = ({
  currentCashbackRate,
  nextLevel,
  cashbackAmount,
  nextLevelCashbackRate,
  currentXp,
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
            <Text
              variant="bodyXs"
              weight="semibold"
              className={clsx(
                'lg:text-body-md flex justify-between leading-none text-white',
                currentXp > 0 ? 'md:text-white' : 'text-white/67',
              )}
            >
              {t('profile.dashboard.rate', { defaultValue: 'Cashback rate' })}
              <span className="lg:text-body-sm">
                {t('profile.dashboard.level', {
                  level: nextLevel,
                  defaultValue: `Level ${nextLevel}`,
                })}
              </span>
            </Text>
            <Text
              variant="bodyLg"
              weight="bold"
              className="mt-1 flex justify-between leading-none lg:mt-2 lg:text-xl"
            >
              <span className="text-primary-250 mr-auto">
                {currentCashbackRate}%
              </span>
              <img src={GrowArrow.src} alt="Grow" className="w-5 lg:w-8" />
              <span className="text-secondary-150 ml-7">
                {nextLevelCashbackRate}%
              </span>
            </Text>
          </div>
        </StatisticTile>
        <StatisticTile
          className="min-w-37.5"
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
          className="min-w-37.5"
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
