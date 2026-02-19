import { z } from 'zod';
import { DEFAULT_VALIDATION_MESSAGES } from '@/libs/auth/shared/schemas';

type PasswordValidationMessages = {
  required: string;
  minLength: string;
  maxLength: string;
  uppercase: string;
  lowercase: string;
  digit: string;
  specialChar: string;
};

export function getRequiredPasswordValidator(
  messages: PasswordValidationMessages = {
    required: DEFAULT_VALIDATION_MESSAGES.passwordRequired,
    minLength: DEFAULT_VALIDATION_MESSAGES.passwordMin,
    maxLength: DEFAULT_VALIDATION_MESSAGES.passwordMax,
    uppercase: DEFAULT_VALIDATION_MESSAGES.passwordUppercase,
    lowercase: DEFAULT_VALIDATION_MESSAGES.passwordLowercase,
    digit: DEFAULT_VALIDATION_MESSAGES.passwordDigit,
    specialChar: DEFAULT_VALIDATION_MESSAGES.passwordSpecialChar,
  },
) {
  return z
    .string({
      required_error: messages.required,
    })
    .min(8, messages.minLength)
    .max(128, messages.maxLength)
    .regex(/[A-Z]/, messages.uppercase)
    .regex(/[a-z]/, messages.lowercase)
    .regex(/\d/, messages.digit)
    .regex(/[^A-Za-z0-9]/, messages.specialChar);
}
