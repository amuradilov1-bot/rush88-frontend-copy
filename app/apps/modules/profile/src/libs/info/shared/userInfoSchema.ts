import type { TFunction } from 'i18next';
import z from 'zod';

export const createUserInfoSchema = (t: TFunction<'info'>) =>
  z.object({
    username: z.string().min(1, t('usernameRequired')),
    kycVerification: z.string().min(1, t('kycVerificationRequired')),
    phone: z.string().min(1, t('phoneRequired')),
    email: z.string().min(1, t('emailRequired')),
    isPhoneVerified: z.boolean(),
    isEmailVerified: z.boolean(),
    isKycVerified: z.boolean(),
  });

export type UserInfoSchema = z.infer<ReturnType<typeof createUserInfoSchema>>;
