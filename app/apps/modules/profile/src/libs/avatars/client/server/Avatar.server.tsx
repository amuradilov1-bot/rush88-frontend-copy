import AvatarClient from '@/libs/avatars/client/components/AvatarItem/Avatar.client';
import { TAvatar } from '@/libs/avatars/shared';
import avatar1 from 'public/images/avatar-1.png';
import avatar2 from 'public/images/avatar-2.png';
import avatar3 from 'public/images/avatar-3.png';

const ITEMS_PER_PAGE = 12;

const AVATARS = [
  { id: 1, url: avatar1.src, name: 'Avatar 1' },
  { id: 2, url: avatar2.src, name: 'Avatar 2' },
  { id: 3, url: avatar3.src, name: 'Avatar 3' },
  { id: 4, url: avatar1.src, name: 'Avatar 4' },
  { id: 5, url: avatar2.src, name: 'Avatar 5' },
  { id: 6, url: avatar3.src, name: 'Avatar 6' },
  { id: 7, url: avatar1.src, name: 'Avatar 7' },
  { id: 8, url: avatar2.src, name: 'Avatar 8' },
  { id: 9, url: avatar3.src, name: 'Avatar 9' },
  { id: 10, url: avatar1.src, name: 'Avatar 10' },
  { id: 11, url: avatar2.src, name: 'Avatar 11' },
  { id: 12, url: avatar3.src, name: 'Avatar 12' },
  { id: 13, url: avatar1.src, name: 'Avatar 13' },
  { id: 14, url: avatar2.src, name: 'Avatar 14' },
  { id: 15, url: avatar3.src, name: 'Avatar 15' },
] as TAvatar[];

const AvatarServer = async () => {
  return (
    <div className="bg-gradient-form-100 mt-5 flex flex-col-reverse justify-between px-4 py-3 md:flex-row md:rounded-lg md:py-10 lg:px-8">
      <AvatarClient items={AVATARS} itemsPerPage={ITEMS_PER_PAGE} />
    </div>
  );
};

export default AvatarServer;
