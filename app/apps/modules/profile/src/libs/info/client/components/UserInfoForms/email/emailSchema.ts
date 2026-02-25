import { TFunction } from 'i18next';
import { z } from 'zod';

export const createEmailSchema = (t: TFunction<'info'>) =>
  z.object({
    email: z.string().min(1, t('emailRequired')),
  });

export const createEmailVerificationSchema = (t: TFunction<'info'>) =>
  z.object({
    verificationCode: z.string().min(1, t('verificationCodeRequired')),
  });

export type EmailSchema = z.infer<ReturnType<typeof createEmailSchema>>;
export type EmailVerificationSchema = z.infer<
  ReturnType<typeof createEmailVerificationSchema>
>;
