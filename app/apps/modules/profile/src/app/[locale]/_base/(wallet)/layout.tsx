import { WalletTabs } from '@/libs/wallet/server/components';

const WalletLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-card-primary mt-2.5 rounded-lg">
      <WalletTabs />
      {children}
    </div>
  );
};

export default WalletLayout;
