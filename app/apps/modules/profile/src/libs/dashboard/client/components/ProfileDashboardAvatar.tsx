import Image from 'next/image';
import NoAvatar from 'public/images/standard-avatar.png';

type DashboardAvatarProps = {
  url?: string;
  userId: string;
};

const ProfileDashboardAvatar = ({ url, userId }: DashboardAvatarProps) => {
  return (
    <div className="mr-8 flex flex-col items-center">
      <div className="border-primary-1270 md:border-side-menu-150 h-18 w-18 shrink-0 rounded-full border-4 md:h-27.5 md:w-27.5 md:border-3">
        <Image src={url || NoAvatar} alt="Icon" width={110} height={110} />
      </div>
      <p className="text-body-xs md:text-body-md mt-1 text-center font-semibold text-white/67 uppercase md:mt-3.5 md:text-white">
        {userId}
      </p>
    </div>
  );
};

export default ProfileDashboardAvatar;
