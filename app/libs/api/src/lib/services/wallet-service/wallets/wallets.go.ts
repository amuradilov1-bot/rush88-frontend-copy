import { WALLET_SERVICE_BASE_URL } from '../config';
import { authFetchWithRetry } from '../../../fetch';
import type { AuthFetchOptions } from '../../../fetch';
import type { EndpointOptions } from '../../core/types';
import type { GetWalletsResponse } from './wallets.types';

export type GetWalletsOptions = EndpointOptions &
  Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>;

export const getWalletsGo = async (
  options?: GetWalletsOptions,
): Promise<GetWalletsResponse> =>
  authFetchWithRetry<GetWalletsResponse>(
    `${WALLET_SERVICE_BASE_URL}/wallet-service/v2/wallets`,
    { method: 'GET', ...options },
  );
