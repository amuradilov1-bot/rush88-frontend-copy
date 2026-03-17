import type { User } from '@casino/api';
import { formatDate } from '@casino/api';
import type { ProfileInfoSchema } from './profileInfoSchema';

export const mapProfileToUserPatch = (
  data: ProfileInfoSchema,
): Partial<User> => ({
  first_name: data.firstName,
  last_name: data.lastName,
  birth_date: formatDate({
    year: data.year,
    month: data.month,
    day: data.day,
  }),
  gender_type: data.gender,
  address: data.address,
  state: data.state,
  zip: data.zipCode,
});
