import {
  getWallets,
  getCurrencyExchange,
  createServerTokenProvider,
  getQueryClient,
  getCurrencyExchangeQueryKey,
  type GetCurrencyExchangeOptions,
} from '@casino/api';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { auth } from '@/auth';
import { WalletContent } from '@/libs/wallet/client/components';
import {
  ActiveCurrency,
  AvailableCurrency,
  CurrencyGroup as CurrencyGroupType,
  CurrencyStatus,
} from '@/libs/wallet/shared/types';
import { FIAT_CURRENCIES } from '@/libs/wallet/shared';

const ACTIVE_MONEY: ActiveCurrency[] = [
  {
    id: 'eur',
    name: 'EUR',
    icon: '🇪🇺',
    balance: 10000,
    group: CurrencyGroupType.money,
    isDefault: true,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
  {
    id: 'dbp',
    name: 'DBP',
    icon: '🏴',
    balance: 0,
    group: CurrencyGroupType.money,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
  {
    id: 'usd',
    name: 'USD',
    icon: '🇺🇸',
    balance: 0,
    group: CurrencyGroupType.money,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
];

const ACTIVE_CRYPTO: ActiveCurrency[] = [
  {
    id: 'bnb-1',
    name: 'BNB',
    icon: '🔶',
    balance: 0,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: true,
    hasActiveWagering: false,
  },
  {
    id: 'bnb-2',
    name: 'BNB',
    icon: '🔶',
    balance: 10000000000000000,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
  {
    id: 'bnb-3',
    name: 'BNB',
    icon: '🔶',
    balance: 0,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: true,
  },
  {
    id: 'bnb-4',
    name: 'BNB',
    icon: '🔶',
    balance: 0,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
  {
    id: 'bnb-5',
    name: 'BNB',
    icon: '🔶',
    balance: 0,
    group: CurrencyGroupType.crypto,
    isDefault: false,
    hasPendingTransactions: false,
    isLockedByCompliance: false,
    hasActiveWagering: false,
  },
];

const AVAILABLE_MONEY: AvailableCurrency[] = [
  {
    id: 'eur-a',
    name: 'EUR',
    icon: '🇪🇺',
    canDeposit: true,
    canWithdraw: true,
    group: CurrencyGroupType.money,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'dbp-a',
    name: 'DBP',
    icon: '🏴',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.money,
    isEnabled: false,
    status: CurrencyStatus.temporarilyDisabled,
  },
  {
    id: 'usd-a',
    name: 'USD',
    icon: '🇺🇸',
    canDeposit: true,
    canWithdraw: false,
    group: CurrencyGroupType.money,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'try-a',
    name: 'TRY',
    icon: '🇹🇷',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.money,
    isEnabled: false,
    status: CurrencyStatus.restricted,
  },
  {
    id: 'rub-a',
    name: 'RUB',
    icon: '🇷🇺',
    canDeposit: false,
    canWithdraw: true,
    group: CurrencyGroupType.money,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'uah-a',
    name: 'UAH',
    icon: '🇺🇦',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.money,
    isEnabled: false,
    status: CurrencyStatus.temporarilyDisabled,
  },
];

const AVAILABLE_CRYPTO: AvailableCurrency[] = [
  {
    id: 'bnb-a1',
    name: 'BNB',
    icon: '🔶',
    canDeposit: true,
    canWithdraw: true,
    group: CurrencyGroupType.crypto,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'bnb-a2',
    name: 'BNB',
    icon: '🔶',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: false,
    status: CurrencyStatus.restricted,
  },
  {
    id: 'bnb-a3',
    name: 'BNB',
    icon: '🔶',
    canDeposit: true,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'bnb-a4',
    name: 'BNB',
    icon: '🔶',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: false,
    status: CurrencyStatus.temporarilyDisabled,
  },
  {
    id: 'bnb-a5',
    name: 'BNB',
    icon: '🔶',
    canDeposit: false,
    canWithdraw: true,
    group: CurrencyGroupType.crypto,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'bnb-a6',
    name: 'BNB',
    icon: '🔶',
    canDeposit: false,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: false,
    status: CurrencyStatus.restricted,
  },
  {
    id: 'bnb-a7',
    name: 'BNB',
    icon: '🔶',
    canDeposit: true,
    canWithdraw: true,
    group: CurrencyGroupType.crypto,
    isEnabled: true,
    status: CurrencyStatus.regular,
  },
  {
    id: 'bnb-a8',
    name: 'BNB',
    icon: '🔶',
    canDeposit: true,
    canWithdraw: false,
    group: CurrencyGroupType.crypto,
    isEnabled: false,
    status: CurrencyStatus.temporarilyDisabled,
  },
];

const prefetchCurrencyExchangeRates = async (
  currencies: ActiveCurrency[],
  queryClient: ReturnType<typeof getQueryClient>,
  options: GetCurrencyExchangeOptions,
) => {
  return Promise.all(
    currencies.flatMap(currency =>
      FIAT_CURRENCIES.map(fiat =>
        queryClient.prefetchQuery({
          queryKey: getCurrencyExchangeQueryKey(
            { params: { from: currency.name, to: fiat } },
            { forceLegacy: true },
          ),
          queryFn: () =>
            getCurrencyExchange({ from: currency.name, to: fiat }, options),
        }),
      ),
    ),
  );
};

const WalletPage = async () => {
  const { provider } = createServerTokenProvider({ auth });
  const serverOptions: GetCurrencyExchangeOptions = {
    tokenProvider: provider,
    isServer: true,
    forceLegacy: true,
  };

  let walletsResponse;
  try {
    walletsResponse = await getWallets(serverOptions);
  } catch {
    walletsResponse = null;
  }
  const walletsData = walletsResponse as {
    data?: {
      activeMoney?: ActiveCurrency[];
      activeCrypto?: ActiveCurrency[];
      availableMoney?: AvailableCurrency[];
      availableCrypto?: AvailableCurrency[];
    };
  } | null;
  const hasData = !!(
    walletsData?.data?.activeMoney?.length ||
    walletsData?.data?.activeCrypto?.length
  );

  const activeMoney = hasData
    ? (walletsData?.data?.activeMoney ?? ACTIVE_MONEY)
    : ACTIVE_MONEY;
  const activeCrypto = hasData
    ? (walletsData?.data?.activeCrypto ?? ACTIVE_CRYPTO)
    : ACTIVE_CRYPTO;
  const availableMoney = hasData
    ? (walletsData?.data?.availableMoney ?? AVAILABLE_MONEY)
    : AVAILABLE_MONEY;
  const availableCrypto = hasData
    ? (walletsData?.data?.availableCrypto ?? AVAILABLE_CRYPTO)
    : AVAILABLE_CRYPTO;

  const allActive = [...activeMoney, ...activeCrypto];

  const queryClient = getQueryClient();

  prefetchCurrencyExchangeRates(allActive, queryClient, serverOptions);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <WalletContent
        activeMoney={activeMoney}
        activeCrypto={activeCrypto}
        availableMoney={availableMoney}
        availableCrypto={availableCrypto}
      />
    </HydrationBoundary>
  );
};

export default WalletPage;
