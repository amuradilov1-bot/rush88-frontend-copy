import { ProfileInfoSection } from './components';
import { UserInfoSection } from './components';

export const Info = () => {
  return (
    <div className="px-4 py-6">
      <UserInfoSection />

      <div
        role="separator"
        className="bg-primary-1250 mx-auto mt-14 mb-8 h-0.5 w-full max-w-7xl"
      />

      <ProfileInfoSection />
    </div>
  );
};
