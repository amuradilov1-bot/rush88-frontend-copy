import { WALLET_SERVICE_BASE_URL } from '../config';
import { authFetchWithRetry } from '../../../fetch';
import type { AuthFetchOptions } from '../../../fetch';
import type {
  UpdateWalletByCurrencyBody,
  UpdateWalletByCurrencyResponse,
} from './updateWalletByCurrency.types';

export const updateWalletByCurrencyPhp = async (
  id: string | number,
  body: UpdateWalletByCurrencyBody,
  options?: AuthFetchOptions,
): Promise<UpdateWalletByCurrencyResponse> =>
  authFetchWithRetry<UpdateWalletByCurrencyResponse>(
    `${WALLET_SERVICE_BASE_URL}/wallet-service/v1/update-wallet-by-currency/${id}`,
    { method: 'PATCH', body, ...options },
  );
