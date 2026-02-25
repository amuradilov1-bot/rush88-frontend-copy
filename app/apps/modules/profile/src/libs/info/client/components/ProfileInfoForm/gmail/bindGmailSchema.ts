import { z } from 'zod';
import type { TFunction } from 'i18next';

export const createGmailBindSchema = (t: TFunction<'info'>) =>
  z.object({
    gmail: z.string().min(1, t('gmailRequired')),
    // Optional on step one, validated explicitly on step two
    gmailCode: z.string().min(1, t('verificationCodeRequired')).optional(),
  });

export type GmailBindSchema = z.infer<ReturnType<typeof createGmailBindSchema>>;
