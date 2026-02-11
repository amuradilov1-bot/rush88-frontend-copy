import Image from 'next/image';
import clsx from 'clsx';
import { avatarActiveClasses, avatarBaseClasses } from './avatar.styles';
import { TAvatar } from '@/libs/types/TAvatar';

type AvatarItemProps = {
  avatar: TAvatar;
  isActive: boolean;
  onSelect: (avatar: TAvatar) => void;
};

const AvatarItem = ({ avatar, isActive, onSelect }: AvatarItemProps) => {
  return (
    <div
      onClick={() => onSelect(avatar)}
      className={clsx(avatarBaseClasses, isActive && avatarActiveClasses)}
    >
      <Image
        className="w-full"
        src={avatar.url}
        alt={avatar.name}
        width={177}
        height={177}
      />
    </div>
  );
};

export default AvatarItem;
