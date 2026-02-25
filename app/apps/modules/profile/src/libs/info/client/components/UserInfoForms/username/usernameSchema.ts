import { TFunction } from 'i18next';
import { z } from 'zod';

export const createUsernameSchema = (t: TFunction<'info'>) =>
  z.object({
    username: z.string().min(1, t('usernameRequired')),
  });

export type UsernameSchema = z.infer<ReturnType<typeof createUsernameSchema>>;
