import ProfileDashboardAvatar from '@/libs/dashboard/client/components/ProfileDashboardAvatar';
import ProfileDashboardProgress from '@/libs/dashboard/client/components/ProfileDashboardProgress';

const USER_INFO = {
  userId: 'SP000000001',
  userName: 'Mister Propper',
  currentLevel: 1,
  nextLevel: 2,
  currentXP: 321,
  requiredXP: 999,
};

const DashboardServer = () => {
  return (
    <div className="bg-gradient-form-100 mt-5 flex flex-col-reverse justify-between px-4 py-3 md:flex-row md:rounded-lg md:py-10 lg:px-8">
      <div className="flex w-full">
        <ProfileDashboardAvatar userId={USER_INFO.userId} />
        <ProfileDashboardProgress
          userName={USER_INFO.userName}
          currentLevel={USER_INFO.currentLevel}
          nextLevel={USER_INFO.nextLevel}
          currentXP={USER_INFO.currentXP}
          requiredXP={USER_INFO.requiredXP}
        />
      </div>
    </div>
  );
};

export default DashboardServer;
