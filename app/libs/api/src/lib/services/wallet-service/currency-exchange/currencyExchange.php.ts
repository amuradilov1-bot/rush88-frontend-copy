import { WALLET_SERVICE_BASE_URL } from '../config';
import { authFetchWithRetry } from '../../../fetch';
import type { GetCurrencyExchangeOptions } from './currencyExchange.go';
import type {
  GetCurrencyExchangeParams,
  GetCurrencyExchangeResponse,
} from './currencyExchange.types';

export const getCurrencyExchangePhp = async (
  { from, to }: GetCurrencyExchangeParams,
  options?: GetCurrencyExchangeOptions,
): Promise<GetCurrencyExchangeResponse> =>
  authFetchWithRetry<GetCurrencyExchangeResponse>(
    `${WALLET_SERVICE_BASE_URL}/wallet-service/v1/exchanger/in?code_from=${from}&code_to=${to}`,
    { method: 'GET', ...options },
  ) as Promise<GetCurrencyExchangeResponse>;
