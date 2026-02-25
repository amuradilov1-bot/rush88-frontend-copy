import { z } from 'zod';
import type { TFunction } from 'i18next';

export const createWhatsappBindSchema = (t: TFunction<'info'>) =>
  z.object({
    whatsappNumber: z.string().min(1, t('whatsappNumberRequired')),
    whatsappCountryCode: z.string().min(1, t('whatsappCountryCodeRequired')),
    // Optional on step one, validated explicitly on step two
    whatsappCode: z.string().min(1, t('verificationCodeRequired')).optional(),
  });

export type WhatsappBindSchema = z.infer<
  ReturnType<typeof createWhatsappBindSchema>
>;
