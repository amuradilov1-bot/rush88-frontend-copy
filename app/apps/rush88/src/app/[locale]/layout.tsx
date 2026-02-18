import { TranslationsProvider } from '@/libs/i18n/components/TranslationsProvider';
import { auth } from '@/auth';
import { AppShell } from '@rush88/layouts';

// TODO: Change to Layout name
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const session = await auth();
  const { locale } = await params;
  return (
    <TranslationsProvider locale={locale} namespaces={['common']}>
      <AppShell locale={locale} isAuthenticated={!!session?.user}>
        {children}
      </AppShell>
    </TranslationsProvider>
  );
}
