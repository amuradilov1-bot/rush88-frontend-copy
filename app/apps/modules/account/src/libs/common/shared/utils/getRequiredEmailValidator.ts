import { z } from 'zod';
import { DEFAULT_VALIDATION_MESSAGES } from '../../../auth/shared/schemas';

type EmailValidationMessages = {
  required: string;
  invalid: string;
};

export function getRequiredEmailValidator(
  messages: EmailValidationMessages = {
    required: DEFAULT_VALIDATION_MESSAGES.emailRequired,
    invalid: DEFAULT_VALIDATION_MESSAGES.emailInvalid,
  },
) {
  return z
    .string({
      required_error: messages.required,
    })
    .email(messages.invalid);
}
