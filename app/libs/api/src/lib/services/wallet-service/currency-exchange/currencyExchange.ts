import { createEndpoint } from '../../core/factory';
import { getCurrencyExchangeGo } from './currencyExchange.go';
import type { GetCurrencyExchangeOptions } from './currencyExchange.go';
import { getCurrencyExchangePhp } from './currencyExchange.php';
import type {
  GetCurrencyExchangeParams,
  GetCurrencyExchangeResponse,
} from './currencyExchange.types';
import { WALLET_SERVICE_DEFAULT_FLAG } from '../config';

export type CurrencyExchangeEndpointParams = {
  params: GetCurrencyExchangeParams;
} & GetCurrencyExchangeOptions;

const getCurrencyExchangeEndpoint = createEndpoint<
  GetCurrencyExchangeResponse,
  CurrencyExchangeEndpointParams
>(
  {
    go: ({ params, ...options }) => getCurrencyExchangeGo(params, options),
    php: ({ params, ...options }) => getCurrencyExchangePhp(params, options),
  },
  WALLET_SERVICE_DEFAULT_FLAG,
);

export const getCurrencyExchange = (
  params: GetCurrencyExchangeParams,
  options?: GetCurrencyExchangeOptions,
): Promise<GetCurrencyExchangeResponse> =>
  getCurrencyExchangeEndpoint({ params, ...options }, options);
