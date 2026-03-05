'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import ProfileDashboardVipCard from '@/libs/dashboard/client/components/ProfileDashboardVipCard';
import { VipLevel } from '@/libs/dashboard/shared';
import SwiperArrow from '@/libs/dashboard/client/components/SwiperArrow';
import { useState } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import { useTranslation } from 'react-i18next';
import { Text } from '@rush88/ui';

type ProfileDashboardVipCarouselProps = {
  items: VipLevel[];
  userLevel: number;
  currentXP: number;
  requiredXP: number;
};

const ProfileDashboardVipCarousel = ({
  items,
  userLevel,
  currentXP,
  requiredXP,
}: ProfileDashboardVipCarouselProps) => {
  const { t } = useTranslation(['common']);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [isStart, setIsStart] = useState<boolean>(true);
  const [isEnd, setIsEnd] = useState<boolean>(false);

  return (
    <section className="mt-7">
      <div className="flex flex-row items-center justify-between">
        <Text
          variant="bodyLg"
          weight="semibold"
          className="text-body-lg font-semibold text-white"
        >
          {t('profile.dashboard.vip_levels', { defaultValue: 'VIP Levels' })}
        </Text>
        <div className="flex-roww flex gap-1">
          <SwiperArrow
            onClick={() => swiper?.slidePrev()}
            back
            disabled={isStart}
            ariaLabel={t('profile.dashboard.backward', {
              defaultValue: 'Backward',
            })}
          />
          <SwiperArrow
            onClick={() => swiper?.slideNext()}
            disabled={isEnd}
            ariaLabel={t('profile.dashboard.forward', {
              defaultValue: 'Forward',
            })}
          />
        </div>
      </div>

      <div className="mt-1">
        <Swiper
          onSwiper={(instance: SwiperType) => {
            setSwiper(instance);
            setIsStart(instance.isBeginning);
            setIsEnd(instance.isEnd);
          }}
          onSlideChange={(instance: SwiperType) => {
            setIsStart(instance.isBeginning);
            setIsEnd(instance.isEnd);
          }}
          className="w-full overflow-visible!"
          slidesPerView={6.5}
          spaceBetween={10}
          breakpoints={{
            360: {
              slidesPerView: 3,
              spaceBetween: 6,
            },
            520: {
              slidesPerView: 4,
            },
            630: {
              slidesPerView: 5,
            },
            768: {
              slidesPerView: 4,
            },
            1110: {
              slidesPerView: 4.5,
            },
            1320: {
              slidesPerView: 5.5,
            },
            1530: {
              slidesPerView: 6.5,
            },
          }}
        >
          {items.map((item, index) => {
            return (
              <SwiperSlide key={item.id}>
                <ProfileDashboardVipCard
                  item={item}
                  key={item.id}
                  userLevel={userLevel}
                  currentXP={currentXP}
                  requiredXP={requiredXP}
                  isLast={index === items.length - 1}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default ProfileDashboardVipCarousel;
