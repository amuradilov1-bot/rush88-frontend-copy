import { TranslationsProvider } from '@/libs/i18n/components/TranslationsProvider';
import ProfileTabsServer from '@/libs/profileTabs/server/ProfileTabs.server';

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <TranslationsProvider locale={locale} namespaces={['common', 'info']}>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4">
        <h1
          style={{
            color: 'white',
            fontSize: '18px',
            fontWeight: '600',
            marginBottom: '20px',
          }}
        >
          PROFILE
        </h1>
        <ProfileTabsServer fallbackTabId={'avatar'} />
        {children}
      </div>
    </TranslationsProvider>
  );
}
