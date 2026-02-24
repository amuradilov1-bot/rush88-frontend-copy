import { z } from 'zod';
import type { TFunction } from 'i18next';

export const createEmailBindSchema = (t: TFunction<'info'>) =>
  z.object({
    email: z.string().min(1, t('emailRequired')),
    // Optional on step one, validated explicitly on step two
    emailCode: z.string().min(1, t('emailCodeRequired')).optional(),
  });
export type EmailBindSchema = z.infer<ReturnType<typeof createEmailBindSchema>>;
