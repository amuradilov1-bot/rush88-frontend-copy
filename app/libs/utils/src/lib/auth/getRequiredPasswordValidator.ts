import { z } from 'zod';

export type PasswordValidationMessages = {
  required: string;
  minLength: string;
  maxLength: string;
  uppercase: string;
  lowercase: string;
  digit: string;
  specialChar: string;
};

export const getRequiredPasswordValidator = (
  messages: PasswordValidationMessages,
) =>
  z
    .string({
      required_error: messages.required,
    })
    .min(8, messages.minLength)
    .max(128, messages.maxLength)
    .regex(/[A-Z]/, messages.uppercase)
    .regex(/[a-z]/, messages.lowercase)
    .regex(/\d/, messages.digit)
    .regex(/[^A-Za-z0-9]/, messages.specialChar);
