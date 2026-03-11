import { Text, UserProfileIcon } from '@rush88/ui';
import { TranslationsProvider, getTranslation } from '@/libs/i18n';
import ProfileTabsServer from '@/libs/profileTabs/server/ProfileTabs.server';
import { AppShell } from '@rush88/layouts';
import { auth } from '@/auth';

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const [{ locale }, { t }, session] = await Promise.all([
    params,
    getTranslation(['common']),
    auth(),
  ]);

  return (
    <TranslationsProvider locale={locale}>
      <AppShell locale={locale} isAuthenticated={!!session?.user}>
        <div className="mx-auto flex w-full max-w-7xl flex-col pr-4">
          <Text
            variant="heading6xl"
            className="my-2.5 flex items-center gap-1.5 text-xs font-semibold text-white uppercase sm:my-5 sm:gap-2 sm:text-lg"
          >
            <UserProfileIcon className="h-4.5 w-4.5 sm:h-5.5 sm:w-5.5" />
            {t('profile.title')}
          </Text>
          <ProfileTabsServer fallbackTabId={'avatar'} />
          {children}
        </div>
      </AppShell>
    </TranslationsProvider>
  );
}
