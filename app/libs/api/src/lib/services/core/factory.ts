import { isFeatureEnabled } from '../../featureFlags';
import type { EndpointImplementations, EndpointOptions } from './types';
import { DEFAULT_FLAG_VALUE } from './config';

/**
 * Creates a generic endpoint handler that routes between Go and PHP implementations
 * based on feature flags or force options.
 */
export function createEndpoint<TResponse, TParams = void>(
  implementations: EndpointImplementations<TResponse, TParams>,
  defaultFlagKey: string,
) {
  return async (
    params: TParams,
    options?: EndpointOptions,
  ): Promise<TResponse> => {
    // Force specific implementation
    if (options?.forceNew) return implementations.go(params);
    if (options?.forceLegacy) return implementations.php(params);

    // Check feature flag
    const flagKey = options?.flagKey ?? defaultFlagKey;
    const useNew = await isFeatureEnabled(flagKey, {
      defaultValue: options?.flagDefault ?? DEFAULT_FLAG_VALUE,
    });

    return useNew ? implementations.go(params) : implementations.php(params);
  };
}

/**
 * Helper to create endpoint without params (like GET requests)
 */
export function createSimpleEndpoint<TResponse>(
  implementations: EndpointImplementations<TResponse, void>,
  defaultFlagKey: string,
) {
  return async (options?: EndpointOptions): Promise<TResponse> => {
    const endpoint = createEndpoint(implementations, defaultFlagKey);
    return endpoint(undefined as void, options);
  };
}
