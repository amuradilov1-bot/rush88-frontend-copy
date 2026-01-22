import AllwalletLogo from '../../../images/wallets/allwallet.avif';
import AllwalletLogoFallback from '../../../images/wallets/allwalletFallback.png';
import CoinbaseLogo from '../../../images/wallets/coinbase.avif';
import CoinbaseLogoFallback from '../../../images/wallets/coinbaseFallback.png';
import MetamaskLogo from '../../../images/wallets/metamask.avif';
import MetamaskLogoFallback from '../../../images/wallets/metamaskFallback.png';
import TrustwalletLogo from '../../../images/wallets/trustwallet.avif';
import TrustwalletLogoFallback from '../../../images/wallets/trustwalletFallback.png';

import { WalletOption } from '../../client/components/AuthForm/types';
import { Badge } from '../../client/components/AuthForm/Badge';

export const walletOptions: WalletOption[] = [
  {
    label: 'Meta Mask',
    badge: (
      <Badge
        avif={MetamaskLogo}
        fallback={MetamaskLogoFallback}
        alt="MetaMask"
        width={30}
        height={30}
      />
    ),
  },
  {
    label: 'Trust Wallet',
    badge: (
      <Badge
        avif={TrustwalletLogo}
        fallback={TrustwalletLogoFallback}
        alt="Trust Wallet"
        width={20}
        height={20}
      />
    ),
  },
  {
    label: 'Coinbase Wallet',
    badge: (
      <Badge
        avif={CoinbaseLogo}
        fallback={CoinbaseLogoFallback}
        alt="Coinbase Wallet"
        width={20}
        height={20}
      />
    ),
  },
  {
    label: 'All Wallet',
    badge: (
      <Badge
        avif={AllwalletLogo}
        fallback={AllwalletLogoFallback}
        alt="All Wallet"
        width={20}
        height={20}
      />
    ),
  },
];
