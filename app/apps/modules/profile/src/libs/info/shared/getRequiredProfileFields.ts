import type { User } from '@rush88/api';
import { formatDate, parseDate } from '@rush88/api';

export const getRequiredProfileFields = (user: User): Partial<User> => {
  return {
    name: user.name,
    birth_date: formatDate(parseDate(user.birth_date ?? '')) || undefined,
    first_name: user.first_name,
    last_name: user.last_name,
    gender_type: user.gender_type,
    address: user.address,
    country_id: user.country_id,
    state: user.state ?? undefined,
    zip: user.zip ?? undefined,
    city: user.city ?? undefined,
  };
};
