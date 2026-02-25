/** @TODO Remove after backend integration */

import type { ProfileInfoSchema, UserInfoSchema } from '../shared';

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

const MOCK_USER_INFO: UserInfoSchema = {
  username: 'john.doe',
  kycVerification: '1234567890',
  phone: '+12015555013',
  email: 'john.doe@rush88.com',
  isPhoneVerified: false,
  isEmailVerified: false,
  isKycVerified: true,
};

/**
 * Mock server-side fetch of profile. Replace with real API call when backend is ready.
 */
export const getProfileInfo = async (): Promise<ProfileInfoSchema> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return { ...MOCK_PROFILE_INFO };
};

export const getUserInfo = async (): Promise<UserInfoSchema> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return { ...MOCK_USER_INFO };
};
