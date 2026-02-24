import { z } from 'zod';
import type { TFunction } from 'i18next';

export const createBindTelegramSchema = (t: TFunction<'info'>) =>
  z.object({
    telegramUsername: z.string().min(1, t('telegramUsernameRequired')),
  });

export type BindTelegramSchema = z.infer<
  ReturnType<typeof createBindTelegramSchema>
>;
