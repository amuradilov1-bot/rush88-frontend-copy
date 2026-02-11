import LanguageSwitcherClient from './LanguageSwitcherClient';

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div>
      <LanguageSwitcherClient locale={locale} />
    </div>
  );
}
