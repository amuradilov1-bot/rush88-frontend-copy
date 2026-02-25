'use client';

import { UsernameForm } from './username';
import { PhoneForm } from './phone';
import { KycForm } from './kyc';
import { EmailForm } from './email';
import type { UserInfoSchema } from '@/libs/info/shared';

type UserInfoFormsProps = {
  data: UserInfoSchema;
};

export const UserInfoForms = ({ data }: UserInfoFormsProps) => {
  const {
    isPhoneVerified,
    isEmailVerified,
    isKycVerified,
    username,
    phone,
    kycVerification,
    email,
  } = data;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,462fr)_minmax(0,571fr)]">
      {/* @TODO: remove this once the API is implemented */}
      <UsernameForm data={username} />
      <PhoneForm data={phone} isVerified={isPhoneVerified} />
      <KycForm data={kycVerification} isVerified={isKycVerified} />
      <EmailForm data={email} isVerified={isEmailVerified} />
    </div>
  );
};
