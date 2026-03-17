// TODO: Create color scheme for user ranks.

import { UserRank } from '@/libs/dashboard/shared';
import {
  CardDecoratorEdge,
  CardDecoratorInn,
  CardDecoratorOut,
  Text,
} from '@casino/ui';
import Image from 'next/image';

import GreenStone from 'public/images/green-stone.avif';
import YellowStone from 'public/images/yellow-stone.avif';
import PurpleStone from 'public/images/purple-stone.avif';
import RedStone from 'public/images/red-stone.avif';
import BlueStone from 'public/images/blue-stone.avif';

import GreenStoneFallback from 'public/images/green-stone.png';
import YellowStoneFallback from 'public/images/yellow-stone.png';
import PurpleStoneFallback from 'public/images/purple-stone.png';
import RedStoneFallback from 'public/images/red-stone.png';
import BlueStoneFallback from 'public/images/blue-stone.png';

type RankDecoratorProps = {
  title: UserRank;
};

const RANK_DECOR_OPTIONS = {
  scavenger: {
    colors: {
      outer: 'text-primary-650',
      inner: 'text-primary-310',
      bottom: 'bg-decor-gradient-1',
      bg: 'bg-gradient-primary-customized',
      cover: 'bg-primary-650',
    },
    image: GreenStone.src,
    fallbackImage: GreenStoneFallback.src,
  },
  warrior: {
    colors: {
      outer: 'text-secondary-125',
      inner: 'text-secondary-115',
      bottom: 'bg-decor-gradient-2',
      bg: 'bg-gradient-yellow-customized',
      cover: 'bg-secondary-125',
    },
    image: YellowStone.src,
    fallbackImage: YellowStoneFallback.src,
  },
  tyrant: {
    colors: {
      outer: 'text-purple-150',
      inner: 'text-purple-200',
      bottom: 'bg-decor-gradient-3',
      bg: 'bg-gradient-purple-customized',
      cover: 'bg-purple-150',
    },
    image: PurpleStone.src,
    fallbackImage: PurpleStoneFallback.src,
  },
  warlord: {
    colors: {
      outer: 'text-secondary-375',
      inner: 'text-secondary-325',
      bottom: 'bg-decor-gradient-4',
      bg: 'bg-gradient-orange-customized',
      cover: 'bg-secondary-375',
    },
    image: RedStone.src,
    fallbackImage: RedStoneFallback.src,
  },
  immortal: {
    colors: {
      outer: 'text-blue-200',
      inner: 'text-blue-150',
      bottom: 'bg-decor-gradient-5',
      bg: 'bg-gradient-blue-customized',
      cover: 'bg-blue-200',
    },
    image: BlueStone.src,
    fallbackImage: BlueStoneFallback.src,
  },
} as const;

const RankDecorator = ({ title }: RankDecoratorProps) => {
  const decorator = RANK_DECOR_OPTIONS[title];

  return (
    <div
      className={`relative flex h-3.5 w-full items-center justify-center rounded-sm md:h-6 ${decorator.colors.bg}`}
    >
      <div className="absolute left-0 h-full w-5">
        <CardDecoratorOut
          className={`absolute top-0 left-0 h-full ${decorator.colors.outer}`}
        />
        <CardDecoratorEdge
          className={`absolute top-0 left-0 h-full ${decorator.colors.inner}`}
        />
        <CardDecoratorInn
          className={`absolute top-1/2 left-1 h-6/10 -translate-y-1/2 md:left-1.5 ${decorator.colors.inner}`}
        />
      </div>

      <div className="flex items-center gap-1">
        <Text
          variant="bodyXs"
          className="text-[8px] font-bold text-white capitalize md:text-xs"
        >
          {title}
        </Text>
        <span className="mb-0.5 flex h-2.5 w-2.5 items-center justify-center md:mb-0 md:h-4.5 md:w-4.5">
          <picture>
            <source srcSet={decorator.image} type="image/avif" />
            <Image
              width={18}
              height={18}
              className="h-full w-full object-contain"
              src={decorator.fallbackImage}
              alt={title}
            />
          </picture>
        </span>
      </div>

      <div className="absolute right-0 h-full w-5">
        <CardDecoratorInn
          className={`absolute top-1/2 right-1 h-6/10 -translate-y-1/2 scale-x-[-1] md:right-1.5 ${decorator.colors.inner}`}
        />
        <CardDecoratorOut
          className={`absolute top-0 right-0 h-full scale-x-[-1] ${decorator.colors.outer}`}
        />
        <CardDecoratorEdge
          className={`absolute top-0 right-0 h-full scale-x-[-1] ${decorator.colors.inner}`}
        />
      </div>
      <span
        className={`absolute bottom-0 left-1/2 h-px w-4/5 -translate-x-1/2 ${decorator.colors.bottom}`}
      ></span>
      <span
        className={`${decorator.colors.cover} absolute bottom-1/2 left-0 -z-2 h-full w-full`}
      ></span>
    </div>
  );
};

export default RankDecorator;
