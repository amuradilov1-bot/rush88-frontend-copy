import { AUTH_SERVICE_BASE_URL } from '../config';
import { authFetch } from '../../../fetch/authFetch';
import type { AuthFetchOptions } from '../../../fetch';
import type { CitiesResponse } from './city.types';

/**
 * Authenticated cities endpoint for PHP backend – requires user token.
 */
import type { EndpointOptions } from '../../core/types';

export type GetCitiesOptions = EndpointOptions &
  Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>;

export const getCitiesPhp = async (
  options?: GetCitiesOptions,
): Promise<CitiesResponse> =>
  authFetch<CitiesResponse>(`${AUTH_SERVICE_BASE_URL}/auth-service/v1/cities`, {
    method: 'GET',
    ...options,
  });
