import { createQueryHook } from '../../core/hooks';
import { getCountries } from './country';
import type { CountriesResponse } from './country.types';

const { useQuery, getQueryKey } = createQueryHook<CountriesResponse, void>(
  () => ['auth-service', 'countries'],
  (_params, options) => getCountries(options),
);

export const useGetCountriesQuery = useQuery;
export const getCountriesQueryKey = getQueryKey;
