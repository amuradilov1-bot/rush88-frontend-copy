import { WalletContent } from '@/libs/wallet/client/components';

type Props = { params: Promise<{ locale: string }> };

const WalletPage = async ({ params }: Props) => {
  const { locale } = await params;
  return <WalletContent locale={locale} />;
};

export default WalletPage;
