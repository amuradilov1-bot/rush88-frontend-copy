import type { User, CountryOption } from '@rush88/api';
import { parseDate } from '@rush88/api';
import type { ProfileInfoSchema } from './profileInfoSchema';

export const mapUserToProfile = (
  user: User,
  countries?: CountryOption[],
): ProfileInfoSchema => {
  const { day, month, year } = parseDate(user.birth_date ?? '');

  let countryIso2 = '';

  if (countries && user.country_id) {
    const match = countries.find(country => country.id === user.country_id);
    if (match) {
      countryIso2 = match.iso2;
    }
  }

  const city =
    user.city && typeof user.city.name === 'string'
      ? user.city.name
      : undefined;

  return {
    firstName: user.first_name ?? '',
    lastName: user.last_name ?? '',
    day,
    month,
    year,
    gender: user.gender_type ?? '',
    country: countryIso2,
    address: user.address ?? '',
    city,
    zipCode: user.zip ?? undefined,
    state: user.state ?? undefined,
  };
};
