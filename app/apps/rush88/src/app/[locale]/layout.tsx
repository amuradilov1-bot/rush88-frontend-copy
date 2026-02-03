import { TranslationsProvider } from '@/libs/i18n/components/TranslationsProvider';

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
      {children}
    </TranslationsProvider>
  );
}
