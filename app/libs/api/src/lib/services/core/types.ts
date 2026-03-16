import type { TokenProvider } from '../../tokenProvider';

export type EndpointOptions = {
  forceLegacy?: boolean;
  forceNew?: boolean;
  flagKey?: string;
  flagDefault?: boolean;
  signal?: AbortSignal;
  tokenProvider?: TokenProvider;
  isServer?: boolean;
};

export type EndpointImplementations<TResponse, TParams = void> = {
  go: (params: TParams) => Promise<TResponse>;
  php: (params: TParams) => Promise<TResponse>;
};

type RequestParams<TParams> = TParams extends void
  ? EndpointOptions
  : EndpointOptions & TParams;

export type QueryHookOptions<TResponse, TParams = void> = {
  query?: {
    enabled?: boolean;
    staleTime?: number;
    gcTime?: number;
  };
  request?: RequestParams<TParams>;
  select?: (data: TResponse) => TResponse;
};

export type MutationHookOptions<TResponse, TParams = void> = {
  mutation?: {
    onSuccess?: (data: TResponse) => void;
    onError?: (error: unknown) => void;
    onMutate?: (variables: TParams) => void;
  };
  request?: EndpointOptions;
};
