import type { User } from '@casino/api';
import type { UserInfoSchema } from './userInfoSchema';

/**
 * Maps API user (getUser()) to UserInfoSchema (username, kyc, phone, email, verification flags).
 */
export const mapUserToUserInfo = (user: User): UserInfoSchema => ({
  username: user.name ?? '',
  kycVerification: user.kyc_level_type ?? '',
  phone: user.phone ?? '',
  email: user.email ?? '',
  isPhoneVerified: Boolean(user.phone_verified_at),
  isEmailVerified: Boolean(user.email_verified_at),
  isKycVerified: user.kyc_level_type === 'verified',
});
