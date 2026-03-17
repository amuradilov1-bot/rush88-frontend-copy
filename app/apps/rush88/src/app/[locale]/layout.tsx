import { auth } from '@/auth';
import { TranslationsProvider } from '@/libs/i18n';
import { AppShell } from '@casino/layouts';

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const session = await auth();
  const { locale } = await params;
  return (
    <TranslationsProvider locale={locale}>
      <AppShell locale={locale} isAuthenticated={!!session?.user}>
        {children}
      </AppShell>
    </TranslationsProvider>
  );
}
