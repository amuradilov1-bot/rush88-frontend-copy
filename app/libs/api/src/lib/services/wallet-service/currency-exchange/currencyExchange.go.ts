import { WALLET_SERVICE_BASE_URL } from '../config';
import { authFetchWithRetry } from '../../../fetch';
import type { AuthFetchOptions } from '../../../fetch';
import type { EndpointOptions } from '../../core/types';
import type {
  GetCurrencyExchangeParams,
  GetCurrencyExchangeResponse,
} from './currencyExchange.types';

export type GetCurrencyExchangeOptions = EndpointOptions &
  Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>;

export const getCurrencyExchangeGo = async (
  { from, to }: GetCurrencyExchangeParams,
  options?: GetCurrencyExchangeOptions,
): Promise<GetCurrencyExchangeResponse> =>
  authFetchWithRetry<GetCurrencyExchangeResponse>(
    `${WALLET_SERVICE_BASE_URL}/wallet-service/v2/exchanger/in?code_from=${from}&code_to=${to}`,
    { method: 'GET', ...options },
  ) as Promise<GetCurrencyExchangeResponse>;
