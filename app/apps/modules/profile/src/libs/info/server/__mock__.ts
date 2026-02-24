/** @TODO Remove after backend integration */

import type { ProfileInfoSchema } from '../shared';

const MOCK_PROFILE_INFO: ProfileInfoSchema = {
  firstName: 'John',
  lastName: 'Doe',
  day: '15',
  month: '06',
  year: '1990',
  gender: 'male',
  country: 'US',
  address: '123 Main St',
  city: 'New York',
  zipCode: '10001',
  state: 'NY',
};

/**
 * Mock server-side fetch of profile. Replace with real API call when backend is ready.
 */
export const getProfileInfo = async (): Promise<ProfileInfoSchema> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return { ...MOCK_PROFILE_INFO };
};
