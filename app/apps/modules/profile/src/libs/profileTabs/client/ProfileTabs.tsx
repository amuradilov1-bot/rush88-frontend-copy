'use client';

import { Tabs, TabsList, TabsTrigger } from '@rush88/ui';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import { PROFILE_ROUTES } from '@/libs/common/shared/routes';

const TABS = [
  { id: 'dashboard', titleKey: 'Dashboard', path: PROFILE_ROUTES.dashboard },
  {
    id: 'wallet',
    titleKey: 'Wallet',
    path: PROFILE_ROUTES.wallet,
  },
  { id: 'info', titleKey: 'User Info', path: PROFILE_ROUTES.info },
  { id: 'avatar', titleKey: 'Avatar', path: PROFILE_ROUTES.avatar },
  { id: 'settings', titleKey: 'Settings', path: PROFILE_ROUTES.settings },
  { id: 'kyc', titleKey: 'KYC', path: PROFILE_ROUTES.kyc },
  { id: 'referral', titleKey: 'Refer-a-Friend', path: PROFILE_ROUTES.referral },
  { id: 'bonus', titleKey: 'Bonus Info', path: PROFILE_ROUTES.bonus },
  { id: 'history', titleKey: 'Game history', path: PROFILE_ROUTES.history },
] as const;

type Tab = (typeof TABS)[number];
type TabId = Tab['id'];

const tabById = new Map<TabId, Tab>(TABS.map(t => [t.id, t]));

export type ProfileTabsLabels = Record<TabId, string>;

export type ProfileTabsProps = {
  fallbackTabId?: TabId;
  labels: ProfileTabsLabels;
  locale?: string;
};

const stripLocalePrefix = (pathname: string, locale?: string): string => {
  if (!locale) return pathname;
  const prefix = `/${locale}`;
  if (pathname === prefix) return '/';
  if (pathname.startsWith(prefix + '/')) return pathname.slice(prefix.length);
  return pathname;
};

const getActiveTabId = (pathname: string): TabId => {
  for (const t of TABS) {
    if (
      pathname === t.path ||
      pathname.startsWith(t.path + '/') ||
      pathname.includes(t.path)
    )
      return t.id;
  }
  return 'avatar';
};

export const ProfileTabs = ({
  fallbackTabId,
  labels,
  locale,
}: ProfileTabsProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const activeId = React.useMemo<TabId>(() => {
    const normalizedPathname = stripLocalePrefix(pathname, locale);
    const id = getActiveTabId(normalizedPathname);
    return id ?? fallbackTabId ?? 'avatar';
  }, [pathname, locale, fallbackTabId]);

  return (
    <div className="bg-tertiary-410 after:bg-gradient-backdrop-dark before:bg-gradient-backdrop-dark relative w-fit max-w-full rounded-sm p-0.5 before:pointer-events-none before:absolute before:top-0 before:left-0 before:z-1 before:h-full before:w-6 before:rotate-180 before:content-[''] after:pointer-events-none after:absolute after:top-0 after:right-0 after:z-1 after:h-full after:w-6 after:content-[''] before:md:hidden after:md:hidden">
      <div className="no-scrollbar overflow-auto">
        <Tabs
          value={activeId}
          variant="default"
          onValueChange={nextId => {
            const href = tabById.get(nextId as TabId)?.path;
            if (!href) return;

            const nextPath = locale ? `/${locale}${href}` : href;
            router.push(nextPath);
          }}
        >
          <TabsList>
            {TABS.map(({ id }) => (
              <TabsTrigger
                className="data-[state=active]:bg-tertiary-700 white-space-nowrap shrink-0 rounded-sm"
                key={id}
                value={id}
              >
                {labels[id]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
};
