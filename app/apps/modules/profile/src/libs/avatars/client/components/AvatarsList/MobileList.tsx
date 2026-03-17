'use client';

import { useMemo } from 'react';
import { ChevronDown, InfiniteList } from '@casino/ui';
import { TAvatar } from '@/libs/avatars/shared';
import AvatarItem from '../AvatarItem/AvatarItem';

type MobileListProps = {
  items: TAvatar[];
  currentId?: number;
  onSelect: (avatar: TAvatar) => void;
};

const ITEMS_PER_ROW = 3;

const MobileList = ({ items, currentId, onSelect }: MobileListProps) => {
  // TODO: change items.length to other value when endpoints will be ready
  const rows = useMemo(() => {
    return Math.ceil(items.length / ITEMS_PER_ROW);
  }, [items.length]);

  return (
    <div className="mt-6 md:mt-0 md:mr-8 lg:mr-12">
      <div className="relative">
        <InfiniteList
          totalCount={rows}
          estimatedItemSize={200}
          overscan={6}
          containerClassName="md:hidden max-h-60vh thin-green-scrollbar"
          itemClassName="px-0"
        >
          {virtualRow => {
            const startIndex = virtualRow.index * ITEMS_PER_ROW;
            const rowItems = items.slice(
              startIndex,
              startIndex + ITEMS_PER_ROW,
            );

            return (
              <div className="grid grid-cols-3 gap-2.5 pb-2.5">
                {rowItems.map((avatar, i) =>
                  avatar ? (
                    <AvatarItem
                      key={avatar.id}
                      avatar={avatar}
                      isActive={currentId === avatar.id}
                      onSelect={onSelect}
                    />
                  ) : (
                    <div key={i}></div>
                  ),
                )}
              </div>
            );
          }}
        </InfiniteList>

        <div className="before:bg-gradient-backdrop-dark-100 pointer-events-none absolute bottom-0 left-0 block h-60 w-full before:pointer-events-none before:absolute before:top-0 before:left-0 before:z-1 before:h-full before:w-full before:content-[''] md:hidden">
          <div className="text-brand-text-100 absolute bottom-0 left-1/2 z-2 h-10 w-10 -translate-x-1/2">
            <ChevronDown />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileList;
