import { z } from 'zod';
import { DEFAULT_VALIDATION_MESSAGES } from '@/libs/auth/shared/schemas';

type EmailValidationMessages = {
  required: string;
  invalid: string;
};

export const getRequiredEmailValidator = (
  messages: EmailValidationMessages = {
    required: DEFAULT_VALIDATION_MESSAGES.emailRequired,
    invalid: DEFAULT_VALIDATION_MESSAGES.emailInvalid,
  },
) =>
  z
    .string({
      required_error: messages.required,
    })
    .email(messages.invalid);
