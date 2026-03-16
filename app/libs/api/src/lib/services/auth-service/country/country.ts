import { getCountries as getCountriesGo } from './country.go';
import { getCountries as getCountriesPhp } from './country.php';
import type { CountriesResponse } from './country.types';
import { createSimpleEndpoint } from '../../core/factory';

export const AUTH_SERVICE_USER_V2_FLAG = 'AUTH_SERVICE_GO_ENABLED';

export const getCountries = createSimpleEndpoint<CountriesResponse>(
  {
    go: getCountriesGo,
    php: getCountriesPhp,
  },
  AUTH_SERVICE_USER_V2_FLAG,
);
