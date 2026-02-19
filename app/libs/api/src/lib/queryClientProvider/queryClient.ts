import {
  QueryClient,
  defaultShouldDehydrateQuery,
} from '@tanstack/react-query';
import { isApiError } from '../errors';
import { isServer } from '@rush88/utils';
import { HTTP_STATUS_CODES } from '../fetch';

const STALE_TIME_1_MINUTE = 60 * 1_000;
const GC_TIME_5_MINUTES = 5 * 60 * 1_000;

function getRetryDelay(attemptIndex: number): number {
  const BASE_DELAY_1_SECOND = 1_000;
  const EXPONENTIAL_FACTOR = 2;
  const MAX_DELAY_30_SECONDS = 30_000;

  const exponentialDelay =
    BASE_DELAY_1_SECOND * EXPONENTIAL_FACTOR ** attemptIndex;
  return Math.min(exponentialDelay, MAX_DELAY_30_SECONDS);
}

function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME_1_MINUTE,
        gcTime: GC_TIME_5_MINUTES,
        refetchOnWindowFocus: false,
        refetchOnMount: true,
        refetchOnReconnect: true,
        retry: (failureCount, error) => {
          // 401: NO retry - authFetchWithRetry handles refresh + redirect
          // 4xx: NO retry - client errors
          // 5xx/network: retry up to 3 times
          if (isApiError(error)) {
            if (
              error.status >= HTTP_STATUS_CODES.BAD_REQUEST &&
              error.status < HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR
            )
              return false;
          }
          return failureCount < 3;
        },
        retryDelay: getRetryDelay,
      },
      mutations: {
        retry: false,
      },
      dehydrate: {
        shouldDehydrateQuery: query =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === 'pending',
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;

/**
 * Get or create a QueryClient.
 * - Server: Always creates new client (no caching across requests)
 * - Browser: Reuses singleton to preserve cache across navigations
 */
export function getQueryClient(): QueryClient {
  if (isServer()) {
    return createQueryClient();
  }
  if (!browserQueryClient) {
    browserQueryClient = createQueryClient();
  }
  return browserQueryClient;
}
