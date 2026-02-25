import { TFunction } from 'i18next';
import { z } from 'zod';

export const createPhoneSchema = (t: TFunction<'info'>) =>
  z.object({
    phone: z.string().min(1, t('phoneRequired')),
    countryCode: z.string().min(1, t('countryCodeRequired')),
  });

export const createPhoneVerificationSchema = (t: TFunction<'info'>) =>
  z.object({
    verificationCode: z.string().min(1, t('codeRequired')),
  });

export type PhoneSchema = z.infer<ReturnType<typeof createPhoneSchema>>;
export type PhoneVerificationSchema = z.infer<
  ReturnType<typeof createPhoneVerificationSchema>
>;
