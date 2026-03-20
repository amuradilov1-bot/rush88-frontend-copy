import { createMutationHook } from '../../core/hooks';
import type { MutationHookOptions } from '../../core/types';
import { useClientTokenProvider } from '../../../tokenProvider';
import { updateWalletByCurrency } from './updateWalletByCurrency';
import type { UpdateWalletByCurrencyOptions } from './updateWalletByCurrency';
import type {
  UpdateWalletByCurrencyBody,
  UpdateWalletByCurrencyResponse,
} from './updateWalletByCurrency.types';

export type UpdateWalletByCurrencyMutationPayload = {
  id: string | number;
} & UpdateWalletByCurrencyBody;

type UseUpdateWalletByCurrencyMutationOptions = Omit<
  MutationHookOptions<
    UpdateWalletByCurrencyResponse,
    UpdateWalletByCurrencyMutationPayload
  >,
  'request'
> & { request?: UpdateWalletByCurrencyOptions };

const useUpdateWalletByCurrencyMutationBase = createMutationHook<
  UpdateWalletByCurrencyResponse,
  UpdateWalletByCurrencyMutationPayload
>((params, options) =>
  updateWalletByCurrency(
    params.id,
    { state: params.state },
    options as UpdateWalletByCurrencyOptions,
  ),
);

export const useUpdateWalletByCurrencyMutation = (
  options?: UseUpdateWalletByCurrencyMutationOptions,
) => {
  const tokenProvider = useClientTokenProvider();
  return useUpdateWalletByCurrencyMutationBase({
    ...options,
    request: {
      forceLegacy: true,
      tokenProvider,
      ...options?.request,
    },
  } as MutationHookOptions<
    UpdateWalletByCurrencyResponse,
    UpdateWalletByCurrencyMutationPayload
  >);
};
