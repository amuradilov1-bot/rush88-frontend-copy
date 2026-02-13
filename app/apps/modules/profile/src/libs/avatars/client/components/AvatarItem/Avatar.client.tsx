// TODO: add functionality when endpoints will be ready

'use client';

import { useState } from 'react';
import CurrentAvatar from '../CurrentAvatar';
import AvatarsList from '../AvatarsList/AvatarsList';
import { TAvatar } from '@/libs/avatars/shared';

type AvatarClientProps = {
  items: TAvatar[];
  itemsPerPage: number;
  userAvatar?: TAvatar;
};

const AvatarClient = ({
  items,
  itemsPerPage,
  userAvatar,
}: AvatarClientProps) => {
  const [currentAvatar, setCurrentAvatar] = useState<TAvatar | undefined>(
    userAvatar,
  );
  const [currentPage, setCurrentPage] = useState<number>(1);

  const handleSave = () => {
    console.log(currentAvatar, 'SAVED');
    //   TODO: add save avatar functionality when endpoints will be ready
  };

  const handleRemove = () => {
    setCurrentAvatar(undefined);
    //   TODO: add remove avatar functionality when endpoints will be ready
  };

  return (
    <>
      <AvatarsList
        items={items}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        currentAvatarId={currentAvatar?.id}
        onAvatarChange={setCurrentAvatar}
      />

      <CurrentAvatar
        currentAvatar={currentAvatar}
        onRemove={handleRemove}
        onSave={handleSave}
      />
    </>
  );
};

export default AvatarClient;
