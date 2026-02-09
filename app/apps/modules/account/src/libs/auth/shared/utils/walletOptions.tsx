import AllwalletLogo from '@/libs/images/wallets/allwallet.avif';
import AllwalletLogoFallback from '@/libs/images/wallets/allwalletFallback.png';
import CoinbaseLogo from '@/libs/images/wallets/coinbase.avif';
import CoinbaseLogoFallback from '@/libs/images/wallets/coinbaseFallback.png';
import MetamaskLogo from '@/libs/images/wallets/metamask.avif';
import MetamaskLogoFallback from '@/libs/images/wallets/metamaskFallback.png';
import TrustwalletLogo from '@/libs/images/wallets/trustwallet.avif';
import TrustwalletLogoFallback from '@/libs/images/wallets/trustwalletFallback.png';

import { WalletOption } from '../../client/components/AuthForm/types';
import { Badge } from '../../client/components/AuthForm/Badge';

export type WalletLabels = {
  metamask: string;
  trustWallet: string;
  coinbase: string;
  allWallet: string;
};

export type WalletAriaLabels = {
  metamask: string;
  trustWallet: string;
  coinbase: string;
  allWallet: string;
};

export function createWalletOptions(
  labels: WalletLabels,
  ariaLabels: WalletAriaLabels,
): WalletOption[] {
  return [
    {
      label: labels.metamask,
      ariaLabel: ariaLabels.metamask,
      badge: (
        <Badge
          avif={MetamaskLogo}
          fallback={MetamaskLogoFallback}
          alt={labels.metamask}
          width={30}
          height={30}
        />
      ),
    },
    {
      label: labels.trustWallet,
      ariaLabel: ariaLabels.trustWallet,
      badge: (
        <Badge
          avif={TrustwalletLogo}
          fallback={TrustwalletLogoFallback}
          alt={labels.trustWallet}
          width={20}
          height={20}
        />
      ),
    },
    {
      label: labels.coinbase,
      ariaLabel: ariaLabels.coinbase,
      badge: (
        <Badge
          avif={CoinbaseLogo}
          fallback={CoinbaseLogoFallback}
          alt={labels.coinbase}
          width={20}
          height={20}
        />
      ),
    },
    {
      label: labels.allWallet,
      ariaLabel: ariaLabels.allWallet,
      badge: (
        <Badge
          avif={AllwalletLogo}
          fallback={AllwalletLogoFallback}
          alt={labels.allWallet}
          width={20}
          height={20}
        />
      ),
    },
  ];
}
