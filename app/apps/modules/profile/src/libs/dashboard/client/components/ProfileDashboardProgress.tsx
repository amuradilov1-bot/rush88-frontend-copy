'use client';

import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { useIsDesktop } from '@casino/hooks';
import { UserRank, getRankTheme } from '../../shared';
import { Text } from '@casino/ui';

type SegmentProgressProps = {
  userName: string;
  currentLevel: number;
  nextLevel: number;
  currentXP: number;
  requiredXP: number;
  userRank: UserRank | undefined;
};

const SEGMENTS_AMOUNT = 38;

export default function ProfileDashboardProgress({
  userName,
  currentLevel,
  nextLevel,
  currentXP,
  requiredXP,
  userRank,
}: SegmentProgressProps) {
  const { t } = useTranslation('common');
  const isDesktop = useIsDesktop();
  const progress = (currentXP / requiredXP) * 100;
  const segmentWidth = 100 / SEGMENTS_AMOUNT;
  const backgroundWidth = 100 * SEGMENTS_AMOUNT;
  const activeSegments = Math.floor((progress / 100) * SEGMENTS_AMOUNT);

  const colorTheme = getRankTheme(userRank);

  const renderSegment = (i: number) => {
    return (
      <div
        key={i}
        style={{
          width: `${segmentWidth}%`,
          backgroundSize: `${backgroundWidth}%`,
          backgroundPositionX: `${i * segmentWidth}%`,
        }}
        className={clsx(
          'h-full rounded-xs border',
          colorTheme.progressSegmentBorderColor,
          {
            [colorTheme.progressBarGradient]: i < activeSegments,
          },
        )}
      ></div>
    );
  };

  const currentLevelText = t('profile.dashboard.level', {
    level: currentLevel,
    defaultValue: `Level ${currentLevel}`,
  });

  const nextLevelText = t('profile.dashboard.level', {
    level: nextLevel,
    defaultValue: `Level ${nextLevel}`,
  });

  return (
    <div className="mt-4.5 w-full max-w-220">
      <Text
        variant="bodySm"
        className="md:text-heading-xl text-body-sm mb-2.5 font-bold text-white md:mb-3"
      >
        {userName}
      </Text>

      {isDesktop && (
        <>
          <div className="mb-3 flex justify-between">
            <Text
              variant="bodyLg"
              weight="semibold"
              className="text-xl text-white/67"
            >
              {currentLevelText}
            </Text>
            <Text
              variant="bodyLg"
              weight="semibold"
              className="text-xl text-white/67"
            >
              {nextLevelText}
            </Text>
          </div>
          <div
            className={clsx(
              'flex h-14 w-full grow gap-1 rounded-md border-2 p-1',
              colorTheme.progressBorderColor,
            )}
          >
            {Array.from({ length: SEGMENTS_AMOUNT }).map((_, i) => {
              return renderSegment(i);
            })}
          </div>
          <Text
            variant="bodyMd"
            weight="semibold"
            className="mt-3 text-right text-white"
          >
            {currentXP}
            <span className="text-white/67"> / {requiredXP} XP</span>
          </Text>
        </>
      )}

      {!isDesktop && (
        <div className="bg-tertiary-370 rounded-md p-2">
          <div className="bg-tertiary-700 h-2">
            <div
              className={`h-full w-full bg-no-repeat ${colorTheme.progressBarGradient}`}
              style={{
                clipPath: `inset(0 ${100 - progress}% 0 0)`,
              }}
            ></div>
          </div>
          <div className="mt-1.5 flex items-center justify-between">
            <Text variant="bodyXs" weight="semibold" className="text-white/67">
              {currentLevelText}
            </Text>
            <Text
              variant="bodyXs"
              weight="semibold"
              className="text-[10px] text-white"
            >
              {currentXP}
              <Text
                variant="bodyXs"
                weight="semibold"
                as="span"
                className="text-[10px] text-white/67"
              >
                {' '}
                / {requiredXP} XP
              </Text>
            </Text>
          </div>
        </div>
      )}
    </div>
  );
}
