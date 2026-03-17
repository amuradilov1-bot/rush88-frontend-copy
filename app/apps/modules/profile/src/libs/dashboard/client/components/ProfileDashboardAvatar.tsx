import Image from 'next/image';
import NoAvatar from 'public/images/standard-avatar.png';
import { UserRank, getRankTheme } from '../../shared';
import { Text } from '@casino/ui';

type DashboardAvatarProps = {
  url?: string;
  userId: string;
  userRank: UserRank | undefined;
};

const ProfileDashboardAvatar = ({
  url,
  userId,
  userRank,
}: DashboardAvatarProps) => {
  const colorTheme = getRankTheme(userRank);

  return (
    <div className="mr-8 flex flex-col items-center">
      <div
        className={`${colorTheme.userBorderColor} h-18 w-18 shrink-0 rounded-full border-4 md:h-27.5 md:w-27.5 md:border-3`}
      >
        <Image src={url || NoAvatar} alt="Icon" width={110} height={110} />
      </div>
      <Text
        variant="bodyXs"
        weight="semibold"
        className="md:text-body-md mt-1 text-center text-white/67 uppercase md:mt-3.5 md:text-white"
      >
        {userId}
      </Text>
    </div>
  );
};

export default ProfileDashboardAvatar;
