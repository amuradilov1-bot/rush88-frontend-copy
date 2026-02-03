import { TranslationsProvider } from '../../../libs/i18n/components/TranslationsProvider';

export default async function Layout({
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
