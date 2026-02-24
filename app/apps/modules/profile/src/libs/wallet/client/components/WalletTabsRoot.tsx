'use client';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { Tabs } from '@rush88/ui';
import type React from 'react';
import { WALLET_TABS, DEFAULT_WALLET_TAB } from '@/libs/wallet/common/shared';
import type { WalletTabValue } from '@/libs/wallet/common/shared';

const sortByPathLengthDesc = (a: { path: string }, b: { path: string }) =>
  b.path.length - a.path.length;

type WalletTabsRootProps = {
  locale?: string;
  children: React.ReactNode;
};

export const WalletTabsRoot = ({ children }: WalletTabsRootProps) => {
  const pathname = usePathname();
  const activeValue = useMemo<WalletTabValue>(() => {
    return (
      [...WALLET_TABS]
        .sort(sortByPathLengthDesc)
        .find(tab => pathname === tab.path || pathname.startsWith(tab.path))
        ?.value ?? DEFAULT_WALLET_TAB
    );
  }, [pathname]);

  return (
    <Tabs variant="dark" value={activeValue}>
      {children}
    </Tabs>
  );
};
