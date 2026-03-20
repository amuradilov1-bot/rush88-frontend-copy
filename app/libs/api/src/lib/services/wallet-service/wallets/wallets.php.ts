import { WALLET_SERVICE_BASE_URL } from '../config';
import { authFetchWithRetry } from '../../../fetch';
import type { GetWalletsOptions } from './wallets.go';
import type { GetWalletsResponse } from './wallets.types';

export const getWalletsPhp = async (
  options?: GetWalletsOptions,
): Promise<GetWalletsResponse> =>
  authFetchWithRetry<GetWalletsResponse>(
    `${WALLET_SERVICE_BASE_URL}/wallet-service/v1/wallets`,
    { method: 'GET', ...options },
  );
