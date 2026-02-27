import { TabsTrigger } from '@rush88/ui';
import Link from 'next/link';

type WalletTabItemProps = {
  value: string;
  href: string;
  activeTabClassName?: string;
  children: React.ReactNode;
};

export const WalletTabItem = ({
  value,
  href,
  activeTabClassName,
  children,
}: WalletTabItemProps) => {
  return (
    <TabsTrigger
      value={value}
      asChild
      activeTabClassName={activeTabClassName}
      className="shrink-0 px-6 py-3"
    >
      <Link href={href} className="text-xs md:text-sm">
        {children}
      </Link>
    </TabsTrigger>
  );
};
