'use client';

import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { useIsDesktop } from '@rush88/hooks';

type SegmentProgressProps = {
  userName: string;
  currentLevel: number;
  nextLevel: number;
  currentXP: number;
  requiredXP: number;
};

const SEGMENTS_AMOUNT = 38;

export default function ProfileDashboardProgress({
  userName,
  currentLevel,
  nextLevel,
  currentXP,
  requiredXP,
}: SegmentProgressProps) {
  const { t } = useTranslation('common');
  const isDesktop = useIsDesktop();
  const progress = (currentXP / requiredXP) * 100;
  const segmentWidth = 100 / SEGMENTS_AMOUNT;
  const backgroundWidth = 100 * SEGMENTS_AMOUNT;
  const activeSegments = Math.floor((progress / 100) * SEGMENTS_AMOUNT);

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
          currentXP <= 0 ? 'border-neutral-700' : 'border-primary-300',
          {
            'bg-gradient-primary-110': i < activeSegments,
          },
        )}
      ></div>
    );
  };

  return (
    <div className="mt-4.5 w-full max-w-220">
      <p className="md:text-heading-xl text-body-sm mb-2.5 font-bold text-white md:mb-3">
        {userName}
      </p>

      {isDesktop && (
        <>
          <div className="mb-3 flex justify-between text-xl font-semibold text-white/67">
            <p>
              {t('profile.dashboard.level', { defaultValue: 'Level' })}{' '}
              {currentLevel}
            </p>
            <p>
              {t('profile.dashboard.level', { defaultValue: 'Level' })}{' '}
              {nextLevel}
            </p>
          </div>
          <div
            className={clsx(
              'flex h-14 w-full grow gap-1 rounded-md border-2 p-1',
              currentXP <= 0 ? 'border-neutral-700' : 'border-primary-300',
            )}
          >
            {Array.from({ length: SEGMENTS_AMOUNT }).map((_, i) => {
              return renderSegment(i);
            })}
          </div>
          <p className="text-body-md mt-3 text-right font-semibold text-white">
            {currentXP}
            <span className="text-white/67"> / {requiredXP} XP</span>
          </p>
        </>
      )}

      {!isDesktop && (
        <div className="bg-tertiary-370 rounded-md p-2">
          <div className="bg-tertiary-700 h-2">
            <div
              className="bg-gradient-primary-110 h-full w-full bg-no-repeat"
              style={{
                clipPath: `inset(0 ${100 - progress}% 0 0)`,
              }}
            ></div>
          </div>
          <div className="text-body-xs mt-1.5 flex items-center justify-between font-semibold text-white/67">
            <p>
              {t('profile.dashboard.level', { defaultValue: 'Level' })}{' '}
              {currentLevel}
            </p>
            <p className="text-white">
              {currentXP}
              <span className="text-white/67"> / {requiredXP} XP</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
