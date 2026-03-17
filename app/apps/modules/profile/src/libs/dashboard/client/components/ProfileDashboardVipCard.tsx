import { Button, Checked, LockIcon, Text } from '@casino/ui';
import { VipLevel, VipLevelBonus } from '@/libs/dashboard/shared';
import { JSX } from 'react';
import clsx from 'clsx';
import RankDecorator from './RankDecorator';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';

type ProfileDashboardVipCardProps = {
  item: VipLevel;
  userLevel: number;
  currentXP: number;
  requiredXP: number;
  isLast: boolean;
};

const ProfileDashboardVipCard = ({
  item,
  userLevel,
  currentXP,
  requiredXP,
  isLast,
}: ProfileDashboardVipCardProps) => {
  const { t } = useTranslation(['common']);
  const isClaimed = item.claimed;
  const isLocked = item.level > userLevel;
  const isCurrentLevel = item.level === userLevel;

  const renderButton = (): JSX.Element => {
    const text = isClaimed
      ? t('profile.dashboard.claimed', { defaultValue: 'Claimed' })
      : t('profile.dashboard.claim', { defaultValue: 'Claim' });
    const reachLevelText = t('profile.dashboard.reachLevel', {
      itemLevel: item.level,
      defaultValue: `Reach level ${item.level}`,
    });
    const colorClass = isClaimed ? 'text-icon-color' : 'text-white';

    const buttonText = (): JSX.Element => {
      if (item.level > userLevel) {
        return (
          <>
            <LockIcon
              width={13}
              height={13}
              className="mr-1.5 h-2 w-2 md:h-3.5 md:w-3.5"
            />
            <Text
              as="span"
              variant="bodyXs"
              weight="semibold"
              className="text-icon-color md:text-body-sm text-[8px] leading-none md:pt-1"
            >
              {reachLevelText}
            </Text>
          </>
        );
      }

      return (
        <>
          <Text
            as="span"
            variant="bodyXs"
            weight="semibold"
            className={`md:text-body-sm text-[8px] leading-none md:pt-1 ${colorClass}`}
          >
            {text}
          </Text>
          <Checked className="ml-1 h-3 w-3 md:h-5 md:w-5" />
        </>
      );
    };

    return (
      <Button
        aria-label={item.level > userLevel ? reachLevelText : text}
        disabled={isClaimed || isLocked}
        variant="tertiary"
        size="sm"
        className={clsx(
          'grow font-semibold',
          'bg-gradient-tertiary-250 hover:bg-gradient-tertiary-275 h-5.5 px-0.5 md:h-auto',
          {
            'text-icon-color': isClaimed || isLocked,
            'text-primary-1400': !isClaimed && !isLocked,
            'bg-gradient-tertiary-225': isCurrentLevel,
          },
        )}
      >
        {buttonText()}
      </Button>
    );
  };

  const getBonusSizeClass = (count: number): string => {
    if (count === 2) return 'w-5.5 h-5.5 md:w-11 md:h-11';
    if (count === 3) return 'w-6 h-6 md:w-8 md:h-8';
    return 'w-7.5 h-7.5 md:w-13 md:h-13';
  };

  const cardWrapperClasses = (): string => {
    const { rank, rankLevel = 1 } = item;

    if (rank === 'scavenger')
      return rankLevel === 1
        ? 'bg-gradient-tertiary-300'
        : 'bg-gradient-primary-50';
    if (rank === 'warrior')
      return rankLevel === 1 ? 'bg-gradient-secondary-75' : 'bg-secondary-105';
    if (rank === 'tyrant')
      return rankLevel === 1 ? 'bg-gradient-purple-100' : 'bg-purple-225';
    if (rank === 'warlord')
      return rankLevel === 1 ? 'bg-gradient-orange-100' : 'bg-secondary-380';
    if (rank === 'immortal')
      return rankLevel === 1 ? 'bg-gradient-blue-100' : 'bg-blue-200';

    return '';
  };

  const cardProgressBar = (): number => {
    if (item.level < userLevel) return 100;
    if (item.level > userLevel) return 0;
    return (currentXP / requiredXP) * 100;
  };

  const getBonusNameFontSize = (length: number) => {
    if (length === 2) return 'md:text-[11px]';
    if (length === 3) return 'md:text-body-es';
    return 'md:text-xs';
  };

  return (
    <div className="relative h-48 md:h-78">
      <div
        className={`relative w-25.5 overflow-hidden rounded-b-md pt-3 md:w-43 md:pt-6`}
      >
        {item.level === userLevel + 1 && (
          <div className="bg-reach-gradient absolute top-0 left-0 -z-7 h-full w-full rounded-t-md p-2 px-2 pt-1 text-center text-[6px] leading-none font-bold text-white md:pt-2 md:text-[10px]">
            {t('profile.dashboard.xpLeft', {
              xpLeft: requiredXP - currentXP,
              defaultValue: `${requiredXP - currentXP}XP left to reach this level`,
            })}
          </div>
        )}
        <div
          className={`h-36 w-25.5 rounded-md p-px md:h-60 md:w-43 ${item.level !== userLevel + 1 && cardWrapperClasses()}`}
        >
          <div
            className={`bg-gradient-tertiary-200 flex h-full w-full flex-col justify-between rounded-md px-1.5 py-2 md:py-3 ${item.level === userLevel && 'bg-gradient-tertiary-250'}`}
          >
            <Text
              variant="bodyMd"
              as="span"
              className="md:text-body-md text-center text-[10px] font-semibold text-white"
            >
              {t('profile.dashboard.level', {
                level: item.level,
                defaultValue: `Level ${item.level}`,
              })}
            </Text>
            <div
              className={`flex flex-wrap items-center justify-center gap-y-1 ${item.level > userLevel && 'grayscale'}`}
            >
              {item.bonuses.map((bonus: VipLevelBonus) => {
                return (
                  <div
                    key={bonus.id}
                    className="flex w-1/2 flex-col items-center justify-center gap-0 md:gap-1"
                  >
                    <div
                      className={`relative flex items-center justify-center ${getBonusSizeClass(item.bonuses.length)}`}
                    >
                      <div className="bg-gradient-tertiary-400 absolute top-0 left-0 mx-auto my-auto h-full w-full rounded-md p-px opacity-42">
                        <div className="bg-gradient-tertiary-500 h-full w-full rounded-md"></div>
                      </div>
                      <div className="-mt-0.5 h-full w-full scale-x-105 scale-y-105">
                        <picture>
                          <source srcSet={bonus.image} type="image/avif" />
                          <Image
                            width={52}
                            height={52}
                            className="h-full w-full object-contain"
                            src={bonus.imageFallback}
                            alt={bonus.name}
                          />
                        </picture>
                      </div>
                    </div>
                    <Text
                      variant="bodyXs"
                      as="span"
                      className={`mt-1 text-center text-[6px] font-bold text-white/67 ${getBonusNameFontSize(item.bonuses.length)}`}
                    >
                      {bonus.name}
                    </Text>
                  </div>
                );
              })}
            </div>
            <div className="flex px-0.5 md:px-2">{renderButton()}</div>
          </div>
        </div>
        {item.rankLevel === 1 && (
          <div className="flex items-center justify-center">
            <RankDecorator title={item.rank} />
          </div>
        )}
      </div>
      <div
        className={`absolute bottom-0 left-0 ml-3 h-1.5 ${!isLast && 'bg-tertiary-362 w-[calc(100%+10px)]'}`}
      >
        <Text
          variant="bodyXs"
          weight="bold"
          as="span"
          className={`absolute -top-1.25 -left-1.5 z-2 h-4 w-4 rounded-full p-0.5 text-center text-[10px] leading-none ${item.level <= userLevel ? 'bg-gradient-primary-600 text-white' : 'bg-disabled-130 text-white/50'}`}
        >
          {item.level}
        </Text>
        {!isLast && (
          <div
            className="bg-primary-125 absolute left-0 z-1 h-full"
            style={{
              width: `${cardProgressBar()}%`,
            }}
          ></div>
        )}
      </div>
    </div>
  );
};

export default ProfileDashboardVipCard;
