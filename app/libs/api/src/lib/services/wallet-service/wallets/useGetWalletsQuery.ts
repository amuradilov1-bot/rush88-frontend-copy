import { createQueryHook } from '../../core/hooks';
import { getWallets } from './wallets';
import type { GetWalletsOptions } from './wallets.go';
import type { GetWalletsResponse } from './wallets.types';

const { useQuery, getQueryKey } = createQueryHook<
  GetWalletsResponse,
  GetWalletsOptions
>(
  () => ['wallet-service', 'wallets'],
  (_params, options) => getWallets(options),
);

export const useGetWalletsQuery = useQuery;
export const getWalletsQueryKey = getQueryKey;
