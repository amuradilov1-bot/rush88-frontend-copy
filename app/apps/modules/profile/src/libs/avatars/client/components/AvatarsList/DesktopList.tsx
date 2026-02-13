'use client';

import { TAvatar } from '@/libs/avatars/shared';
import { DefaultPagination as AvatarsPagination } from '@rush88/ui';
import AvatarItem from '../AvatarItem/AvatarItem';

type DesktopListProps = {
  items: TAvatar[];
  itemsPerPage: number;
  currentPage: number;
  currentId?: number;
  onPageChange: (page: number) => void;
  onSelect: (avatar: TAvatar) => void;
};

const DesktopList = ({
  items,
  itemsPerPage,
  currentPage,
  currentId,
  onPageChange,
  onSelect,
}: DesktopListProps) => {
  return (
    <div className="mt-6 w-full md:mt-0 md:mr-8 md:max-w-110 lg:mr-12 lg:max-w-145">
      <div className="relative md:mb-8">
        <div className="grid grid-cols-3 gap-2.5 lg:gap-6">
          {items.map(avatar => (
            <AvatarItem
              key={avatar.id}
              avatar={avatar}
              isActive={currentId === avatar.id}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>

      <div className="hidden md:block">
        <AvatarsPagination
          totalItems={items.length}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
};

export default DesktopList;
