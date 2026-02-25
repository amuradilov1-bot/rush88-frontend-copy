import { TFunction } from 'i18next';
import { z } from 'zod';

export const createKycSchema = (t: TFunction<'info'>) =>
  z.object({
    kycVerification: z.string().min(1, t('kycVerificationRequired')),
  });

export type KycSchema = z.infer<ReturnType<typeof createKycSchema>>;
