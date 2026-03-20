import { createEndpoint } from '../../core/factory';
import type { AuthFetchOptions } from '../../../fetch';
import type { EndpointOptions } from '../../core/types';
import { updateWalletByCurrencyGo } from './updateWalletByCurrency.go';
import { updateWalletByCurrencyPhp } from './updateWalletByCurrency.php';
import type {
  UpdateWalletByCurrencyBody,
  UpdateWalletByCurrencyResponse,
} from './updateWalletByCurrency.types';
import { WALLET_SERVICE_DEFAULT_FLAG } from '../config';

export type UpdateWalletByCurrencyOptions = EndpointOptions &
  Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>;

export type UpdateWalletByCurrencyParams = {
  params: { id: string | number } & UpdateWalletByCurrencyBody;
} & UpdateWalletByCurrencyOptions;

const updateWalletByCurrencyEndpoint = createEndpoint<
  UpdateWalletByCurrencyResponse,
  UpdateWalletByCurrencyParams
>(
  {
    go: ({ params, ...options }) =>
      updateWalletByCurrencyGo(params.id, { state: params.state }, options),
    php: ({ params, ...options }) =>
      updateWalletByCurrencyPhp(params.id, { state: params.state }, options),
  },
  WALLET_SERVICE_DEFAULT_FLAG,
);

export const updateWalletByCurrency = (
  id: string | number,
  body: UpdateWalletByCurrencyBody,
  options?: UpdateWalletByCurrencyOptions,
): Promise<UpdateWalletByCurrencyResponse> =>
  updateWalletByCurrencyEndpoint(
    { params: { id, ...body }, ...options },
    options,
  );
