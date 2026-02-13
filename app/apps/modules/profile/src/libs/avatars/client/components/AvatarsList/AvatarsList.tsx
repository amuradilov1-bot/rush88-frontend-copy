'use client';

import { useEffect, useState } from 'react';
import DesktopList from './DesktopList';
import MobileList from './MobileList';
import { useIsDesktop } from '@rush88/hooks';
import { TAvatar } from '@/libs/avatars/shared';

type AvatarListProps = {
  items: TAvatar[];
  itemsPerPage: number;
  currentPage: number;
  currentAvatarId?: number;
  onPageChange: (page: number) => void;
  onAvatarChange?: (value: TAvatar) => void;
};

const MOBILE_BREAKPOINT = 768;

const AvatarsList = ({
  items,
  itemsPerPage,
  currentPage,
  currentAvatarId,
  onPageChange,
  onAvatarChange,
}: AvatarListProps) => {
  const [currentId, setCurrentId] = useState<number | undefined>(
    currentAvatarId,
  );

  useEffect(() => {
    setCurrentId(currentAvatarId);
  }, [currentAvatarId]);

  const isDesktop = useIsDesktop(MOBILE_BREAKPOINT);

  const handleAvatarChange = (avatar: TAvatar) => {
    setCurrentId(avatar.id);
    if (onAvatarChange) onAvatarChange(avatar);
  };

  if (isDesktop) {
    return (
      <DesktopList
        items={items}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        currentId={currentId}
        onPageChange={onPageChange}
        onSelect={handleAvatarChange}
      />
    );
  }

  // TODO: add mobile list props ( fetchNextPage etc. ) when endpoints will be ready
  return (
    <MobileList
      items={items}
      currentId={currentId}
      onSelect={handleAvatarChange}
    />
  );
};

export default AvatarsList;
