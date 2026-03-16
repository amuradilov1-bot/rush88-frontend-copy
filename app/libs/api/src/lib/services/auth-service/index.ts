export { AUTH_SERVICE_BASE_URL, AUTH_SERVICE_DEFAULT_FLAG } from './config';

// User endpoints
export { AUTH_SERVICE_USER_V2_FLAG, getUser } from './user/user';
export type { User } from './user/user.types';
export {
  getUserQueryKey as authServiceUserQueryKey,
  useGetUserQuery as useUserQuery,
} from './user/useGetUserQuery';
export { usePatchUserMutation } from './user/usePatchUserMutation';

// Avatar endpoints
export { useDeleteAvatarMutation } from './user/avatar/useDeleteAvatarMutation';
export { DELETE_AVATAR_FLAG, deleteAvatar } from './user/avatar/avatar';

// Password endpoints
export { updatePassword } from './user/password';
export type { UpdatePasswordParams } from './user/password';
// Country endpoints
export {
  getCountriesQueryKey as authServiceCountriesQueryKey,
  useGetCountriesQuery as useCountriesQuery,
} from './country/useGetCountriesQuery';
export { getCountries } from './country/country';
export type {
  Country,
  CountriesResponse,
  CountryOption,
} from './country/country.types';
// City endpoints
export { getCities } from './city/city';
export type { City, CitiesResponse, CityOption } from './city/city.types';
