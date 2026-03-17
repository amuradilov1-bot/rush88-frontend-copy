'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Select } from '@rush88/ui';
import CoolingOffImg from 'public/images/cooling-off-image.avif';
import CoolingOffImgFallback from 'public/images/cooling-off-image.png';

export const CoolOff = () => {
  const { t } = useTranslation('coolOff');
  const [selectedPeriod, setSelectedPeriod] = useState<string>();

  const coolOffPeriods = [
    { label: t('periods.sixHours'), value: '1' },
    { label: t('periods.oneDay'), value: '2' },
    { label: t('periods.threeDays'), value: '3' },
  ];

  return (
    <div className="border-black-700 bg-tertiary-490 mt-5 rounded-sm border-b-0 pb-5 md:border-b">
      <div className="bg-tertiary-340 mb-2 flex w-full items-center gap-3.5 rounded-t-md px-3.5 py-2 md:mb-4.5 md:bg-transparent md:p-0">
        <div className="border-primary-320 flex h-11 w-9 overflow-hidden rounded-[2px] border md:hidden">
          <picture>
            <source srcSet={CoolingOffImg.src} type="image/avif" />
            <Image
              src={CoolingOffImgFallback}
              alt={t('title')}
              width={37}
              height={44}
            />
          </picture>
        </div>

        <h2 className="text-[13px] font-semibold text-white uppercase md:text-lg">
          {t('title')}
        </h2>
      </div>

      <div className="flex gap-7.5">
        <div className="border-primary-320 hidden h-39 w-33 overflow-hidden rounded-sm border md:flex">
          <picture>
            <source srcSet={CoolingOffImg.src} type="image/avif" />
            <Image
              src={CoolingOffImgFallback}
              alt={t('title')}
              width={132}
              height={156}
            />
          </picture>
        </div>

        <div className="flex w-full max-w-full flex-col px-2.5 text-white md:max-w-80 md:px-0 lg:max-w-128">
          <h3 className="mb-3 text-sm font-semibold md:mb-4 md:text-base">
            {t('selectPeriod')}
          </h3>

          <div className="mb-3 md:mb-4">
            <Select
              options={coolOffPeriods}
              value={selectedPeriod}
              onValueChange={setSelectedPeriod}
              placeholder={t('selectPeriod')}
              triggerProps={{
                'aria-label': 'Select self-restraint period',
                className: 'border-primary-320 h-10.5 max-w-80',
              }}
            />
          </div>

          <p className="text-secondary mb-2 text-sm">{t('blockingWarning')}</p>

          <div className="mt-2 flex justify-center md:justify-start lg:mt-4">
            <Button
              variant="primary"
              size="md"
              className="h-10.5 text-base font-semibold"
              disabled={!selectedPeriod}
            >
              {t('confirm')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
