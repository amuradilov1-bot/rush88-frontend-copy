import AvatarClient from '../../client/components/Avatar.client';
import { TAvatar } from '@/libs/types/TAvatar';

const ITEMS_PER_PAGE = 12;

const AVATARS = [
  { id: 1, url: '/images/avatar-1.png', name: 'Avatar 1' },
  { id: 2, url: '/images/avatar-2.png', name: 'Avatar 2' },
  { id: 3, url: '/images/avatar-3.png', name: 'Avatar 3' },
  { id: 4, url: '/images/avatar-1.png', name: 'Avatar 4' },
  { id: 5, url: '/images/avatar-2.png', name: 'Avatar 5' },
  { id: 6, url: '/images/avatar-3.png', name: 'Avatar 6' },
  { id: 7, url: '/images/avatar-1.png', name: 'Avatar 7' },
  { id: 8, url: '/images/avatar-2.png', name: 'Avatar 8' },
  { id: 9, url: '/images/avatar-3.png', name: 'Avatar 9' },
  { id: 10, url: '/images/avatar-1.png', name: 'Avatar 10' },
  { id: 11, url: '/images/avatar-2.png', name: 'Avatar 11' },
  { id: 12, url: '/images/avatar-3.png', name: 'Avatar 12' },
  { id: 13, url: '/images/avatar-1.png', name: 'Avatar 13' },
  { id: 14, url: '/images/avatar-2.png', name: 'Avatar 14' },
  { id: 15, url: '/images/avatar-3.png', name: 'Avatar 15' },
] as TAvatar[];

const AvatarServer = async () => {
  return (
    <div className="bg-gradient-form-100 mt-5 flex flex-col-reverse justify-between px-4 py-3 md:flex-row md:rounded-lg md:py-10 lg:px-8">
      <AvatarClient items={AVATARS} itemsPerPage={ITEMS_PER_PAGE} />
    </div>
  );
};

export default AvatarServer;
