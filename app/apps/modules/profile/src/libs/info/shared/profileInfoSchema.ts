import { z } from 'zod';
import type { TFunction } from 'i18next';

export const createProfileInfoSchema = (t: TFunction<'info'>) =>
  z
    .object({
      firstName: z.string().min(1, t('firstNameRequired')),
      lastName: z.string().min(1, t('lastNameRequired')),
      day: z.string().min(1, t('dayRequired')),
      month: z.string().min(1, t('monthRequired')),
      year: z.string().min(4, t('yearRequired')),
      gender: z.string().min(1, t('genderRequired')),
      country: z.string().min(1, t('countryRequired')),
      address: z.string().min(1, t('addressRequired')),
      city: z.string().optional(),
      zipCode: z.string().optional(),
      state: z.string().optional(),
    })
    .refine(
      data => new Date(`${data.year}-${data.month}-${data.day}`) <= new Date(),
      { message: t('dateOfBirthPast'), path: ['day', 'month', 'year'] },
    );

export type ProfileInfoSchema = z.infer<
  ReturnType<typeof createProfileInfoSchema>
>;
