import { createEndpoint } from '../../core/factory';
import { getWalletsGo } from './wallets.go';
import type { GetWalletsOptions } from './wallets.go';
import { getWalletsPhp } from './wallets.php';
import type { GetWalletsResponse } from './wallets.types';
import { WALLET_SERVICE_DEFAULT_FLAG } from '../config';

const getWalletsEndpoint = createEndpoint<
  GetWalletsResponse,
  GetWalletsOptions
>({ go: getWalletsGo, php: getWalletsPhp }, WALLET_SERVICE_DEFAULT_FLAG);

export const getWallets = (
  options?: GetWalletsOptions,
): Promise<GetWalletsResponse> =>
  getWalletsEndpoint(options ?? ({} as GetWalletsOptions), options);
