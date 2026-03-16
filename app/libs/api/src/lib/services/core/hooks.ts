import { useQuery, useMutation, type QueryKey } from '@tanstack/react-query';
import type { ApiError } from '../../errors';
import type {
  EndpointOptions,
  QueryHookOptions,
  MutationHookOptions,
} from './types';

/**
 * Creates a generic query hook factory
 */
export const createQueryHook = <TResponse, TParams = void>(
  queryKeyPrefix:
    | string[]
    | ((params?: TParams, options?: EndpointOptions) => unknown[]),
  fetcher: (params: TParams, options?: EndpointOptions) => Promise<TResponse>,
) => {
  const getQueryKey = (
    params?: TParams,
    options?: EndpointOptions,
  ): QueryKey => {
    const prefix =
      typeof queryKeyPrefix === 'function'
        ? queryKeyPrefix(params, options)
        : [...queryKeyPrefix, params];
    return [
      ...prefix,
      options?.forceNew ? 'new' : options?.forceLegacy ? 'legacy' : 'flag',
    ];
  };

  const useEndpointQuery = (options?: QueryHookOptions<TResponse, TParams>) => {
    const { request, query, select } = options || {};
    const {
      forceLegacy,
      forceNew,
      flagKey,
      flagDefault,
      signal,
      tokenProvider,
      isServer,
      ...params
    } = (request || {}) as EndpointOptions & TParams;

    const endpointOptions: EndpointOptions = {
      forceLegacy,
      forceNew,
      flagKey,
      flagDefault,
      signal,
      tokenProvider,
      isServer,
    };

    return useQuery<TResponse, ApiError>({
      queryKey: getQueryKey(params as TParams, endpointOptions),
      queryFn: ({ signal: querySignal }) =>
        fetcher(params as TParams, {
          ...endpointOptions,
          signal: signal ?? querySignal,
        }),
      enabled: query?.enabled,
      staleTime: query?.staleTime,
      gcTime: query?.gcTime,
      select,
    });
  };

  return { useQuery: useEndpointQuery, getQueryKey };
};

/**
 * Creates a generic mutation hook factory
 */
export const createMutationHook =
  <TResponse, TParams = void>(
    mutationFn: (
      params: TParams,
      options?: EndpointOptions,
    ) => Promise<TResponse>,
  ) =>
  (options?: MutationHookOptions<TResponse, TParams>) => {
    const { request, mutation } = options || {};

    return useMutation<TResponse, ApiError, TParams>({
      mutationFn: (params: TParams) => mutationFn(params, request),
      onSuccess: mutation?.onSuccess,
      onError: mutation?.onError,
      onMutate: mutation?.onMutate,
    });
  };

/**
 * Creates a mutation hook for endpoints without parameters
 */
export const createSimpleMutationHook =
  <TResponse>(mutationFn: (options?: EndpointOptions) => Promise<TResponse>) =>
  (options?: MutationHookOptions<TResponse, void>) => {
    const { request, mutation } = options || {};

    return useMutation<TResponse, ApiError, void>({
      mutationFn: () => mutationFn(request),
      onSuccess: mutation?.onSuccess,
      onError: mutation?.onError,
    });
  };
