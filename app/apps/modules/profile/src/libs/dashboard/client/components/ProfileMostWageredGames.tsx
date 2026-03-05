'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { WageredGame } from '../../shared';
import { useScrollOverflow } from '@rush88/hooks';

type ProfileMostWageredGamesProps = {
  games: WageredGame[];
};

const ProfileMostWageredGames = ({ games }: ProfileMostWageredGamesProps) => {
  const { scrollRef, canScrollLeft, canScrollRight } =
    useScrollOverflow<HTMLDivElement>();

  const maskStyle = useMemo(() => {
    if (canScrollLeft && canScrollRight) return 'scroll-block-fade-both';

    if (canScrollRight) return 'scroll-block-fade-right';

    if (canScrollLeft) return 'scroll-block-fade-left';

    return {};
  }, [canScrollLeft, canScrollRight]);

  return (
    <div
      ref={scrollRef}
      className={`${maskStyle} scrollbar-hide no-scrollbar flex gap-1 overflow-x-auto transition duration-200 md:gap-2.5`}
    >
      {games.map(game => (
        <div
          key={game.id}
          className="bg-tertiary-700 flex min-w-26 flex-col items-center gap-1 rounded-lg p-2 md:min-w-59 md:flex-row md:gap-3"
        >
          <Image
            src={game.image}
            alt={game.name}
            width={48}
            height={48}
            className="rounded-sm md:h-14 md:w-14"
          />
          <span className="md:text-body-md text-center text-[10px] font-semibold text-white md:text-left">
            {game.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ProfileMostWageredGames;
