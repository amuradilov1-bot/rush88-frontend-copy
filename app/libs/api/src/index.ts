export { isFeatureEnabled } from './lib/featureFlags';
export {
  ApiError,
  AuthenticationError,
  API_ERROR_CODES,
  isApiError,
  isAuthenticationError,
} from './lib/errors';
export type { ApiErrorResponse } from './lib/errors';

export {
  HTTP_STATUS_CODES,
  fetchWrapper,
  authFetch,
  authFetchWithRetry,
  type AuthFetchOptions,
} from './lib/fetch';

export {
  createServerTokenProvider,
  createClientTokenProvider,
  useClientTokenProvider,
} from './lib/tokenProvider';

export { getQueryClient, QueryProvider } from './lib/queryClientProvider';

export * from './lib/queries/auth';
export * from './lib/services';
export * from './lib/utils';
