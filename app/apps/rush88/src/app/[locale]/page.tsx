import LanguageSwitcherClient from './LanguageSwitcherClient';

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div className="h-screen bg-[linear-gradient(180deg,#114D46_0%,#111830_52.37%)]">
      <LanguageSwitcherClient locale={locale} />
    </div>
  );
}
