import type { AuthFetchOptions } from '../../../fetch';
import type { EndpointOptions } from '../../core/types';
import { createEndpoint } from '../../core/factory';
import { getCitiesGo } from './city.go';
import { getCitiesPhp } from './city.php';
import type { CitiesResponse } from './city.types';

export const AUTH_SERVICE_CITY_V2_FLAG = 'AUTH_SERVICE_GO_ENABLED';

export type GetCitiesOptions = EndpointOptions &
  Pick<AuthFetchOptions, 'tokenProvider' | 'isServer'>;

const getCitiesEndpoint = createEndpoint<CitiesResponse, GetCitiesOptions>(
  { go: getCitiesGo, php: getCitiesPhp },
  AUTH_SERVICE_CITY_V2_FLAG,
);

export const getCities = (
  options?: GetCitiesOptions,
): Promise<CitiesResponse> =>
  getCitiesEndpoint(options ?? ({} as GetCitiesOptions), options);
