import { createQueryHook } from '../../core/hooks';
import type { QueryHookOptions } from '../../core/types';
import { useClientTokenProvider } from '../../../tokenProvider';
import { getCurrencyExchange } from './currencyExchange';
import type { GetCurrencyExchangeParams } from './currencyExchange.types';
import type { GetCurrencyExchangeResponse } from './currencyExchange.types';

const { useQuery, getQueryKey } = createQueryHook<
  GetCurrencyExchangeResponse,
  { params: GetCurrencyExchangeParams }
>(
  props => [
    'wallet-service',
    'exchanger/in',
    props?.params?.from,
    props?.params?.to,
  ],
  (props, options) => getCurrencyExchange(props.params, options),
);

export const useGetCurrencyExchangeQuery = (
  options?: QueryHookOptions<
    GetCurrencyExchangeResponse,
    { params: GetCurrencyExchangeParams }
  >,
) => {
  const tokenProvider = useClientTokenProvider();
  return useQuery({
    ...options,
    request: {
      forceLegacy: true,
      tokenProvider,
      ...options?.request,
    } as QueryHookOptions<
      GetCurrencyExchangeResponse,
      { params: GetCurrencyExchangeParams }
    >['request'],
  });
};
export const getCurrencyExchangeQueryKey = getQueryKey;
