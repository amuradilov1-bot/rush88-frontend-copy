import React from 'react';
import { getTranslation } from '../../../i18n/getTranslation';
import { ProfileTabs } from '../../../client/components/ProfileTabs';

export type ProfileTabsServerProps = {
  fallbackTabId?:
    | 'dashboard'
    | 'wallet'
    | 'info'
    | 'avatar'
    | 'settings'
    | 'kyc'
    | 'referral'
    | 'bonus'
    | 'history';
};

export default async function ProfileTabsServer(props: ProfileTabsServerProps) {
  const { t, lng } = await getTranslation(['common']);

  return (
    <ProfileTabs
      locale={lng}
      fallbackTabId={props.fallbackTabId ?? 'avatar'}
      labels={{
        dashboard: t('profile.tabs.dashboard', { defaultValue: 'Dashboard' }),
        wallet: t('profile.tabs.wallet', { defaultValue: 'Wallet' }),
        info: t('profile.tabs.info', { defaultValue: 'User Info' }),
        avatar: t('profile.tabs.avatar', { defaultValue: 'Avatar' }),
        settings: t('profile.tabs.settings', { defaultValue: 'Settings' }),
        kyc: t('profile.tabs.kyc', { defaultValue: 'KYC' }),
        referral: t('profile.tabs.referral', {
          defaultValue: 'Refer-a-Friend',
        }),
        bonus: t('profile.tabs.bonus', { defaultValue: 'Bonus Info' }),
        history: t('profile.tabs.history', { defaultValue: 'Game history' }),
      }}
    />
  );
}
