import { Text, UserProfileIcon } from '@rush88/ui';
import { TranslationsProvider } from '@/libs/i18n/components/TranslationsProvider';
import ProfileTabsServer from '@/libs/profileTabs/server/ProfileTabs.server';
import { getTranslation } from '@/libs/i18n/getTranslation';

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { t } = await getTranslation(['common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common', 'info']}>
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4">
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
    </TranslationsProvider>
  );
}
