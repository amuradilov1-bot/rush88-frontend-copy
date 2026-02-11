import { TranslationsProvider } from '@/libs/i18n/components/TranslationsProvider';
import { AppShell } from '@rush88/layouts';

// TODO: Change to Layout name
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <TranslationsProvider locale={locale} namespaces={['common']}>
      <AppShell>{children}</AppShell>;
    </TranslationsProvider>
  );
}
