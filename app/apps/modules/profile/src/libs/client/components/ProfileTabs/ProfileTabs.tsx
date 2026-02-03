'use client';

import { Tabs, TabsList, TabsTrigger } from '@rush88/ui';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';

const TABS = [
  { id: 'dashboard', titleKey: 'Dashboard', path: '/profile/dashboard' },
  { id: 'wallet', titleKey: 'Wallet', path: '/profile/wallet' },
  { id: 'info', titleKey: 'User Info', path: '/profile/info' },
  { id: 'avatar', titleKey: 'Avatar', path: '/profile/avatar' },
  { id: 'settings', titleKey: 'Settings', path: '/profile/settings' },
  { id: 'kyc', titleKey: 'KYC', path: '/profile/kyc' },
  { id: 'referral', titleKey: 'Refer-a-Friend', path: '/profile/referral' },
  { id: 'bonus', titleKey: 'Bonus Info', path: '/profile/bonus' },
  { id: 'history', titleKey: 'Game history', path: '/profile/history' },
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

function stripLocalePrefix(pathname: string, locale?: string): string {
  if (!locale) return pathname;
  const prefix = `/${locale}`;
  if (pathname === prefix) return '/';
  if (pathname.startsWith(prefix + '/')) return pathname.slice(prefix.length);
  return pathname;
}

function getActiveTabId(pathname: string): TabId {
  for (const t of TABS) {
    if (pathname === t.path || pathname.startsWith(t.path + '/')) return t.id;
  }
  return 'avatar';
}

export function ProfileTabs({
  fallbackTabId,
  labels,
  locale,
}: ProfileTabsProps) {
  const router = useRouter();
  const pathname = usePathname();

  const activeId = React.useMemo<TabId>(() => {
    const normalizedPathname = stripLocalePrefix(pathname, locale);
    const id = getActiveTabId(normalizedPathname);
    return id ?? fallbackTabId ?? 'avatar';
  }, [pathname, locale, fallbackTabId]);

  return (
    <div className="bg-tertiary-410 w-fit rounded-sm p-0.5">
      <Tabs
        defaultValue={activeId}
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
              className="data-[state=active]:bg-tertiary-700 rounded-sm"
              key={id}
              value={id}
            >
              {labels[id]}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
}
