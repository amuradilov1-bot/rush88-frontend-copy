import { z } from 'zod';
import { DEFAULT_VALIDATION_MESSAGES } from '../../../auth/shared/schemas';

type PasswordValidationMessages = {
  required: string;
  minLength: string;
};

export function getRequiredPasswordValidator(
  messages: PasswordValidationMessages = {
    required: DEFAULT_VALIDATION_MESSAGES.passwordRequired,
    minLength: DEFAULT_VALIDATION_MESSAGES.passwordMin,
  },
) {
  return z
    .string({
      required_error: messages.required,
    })
    .min(8, messages.minLength);
}
