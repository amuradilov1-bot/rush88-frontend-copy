import type { CountriesResponse } from './country.types';
import { AUTH_SERVICE_BASE_URL } from '../config';
import { fetchWrapper } from '../../../fetch';

export const getCountries = async (): Promise<CountriesResponse> =>
  fetchWrapper<CountriesResponse>(
    `${AUTH_SERVICE_BASE_URL}/auth-service/v2/countries`,
  );
