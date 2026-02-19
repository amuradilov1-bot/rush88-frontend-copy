import { z } from 'zod';
import { DEFAULT_VALIDATION_MESSAGES } from '@/libs/auth/shared/schemas';

type VerificationCodeMessages = {
  required: string;
  invalid: string;
};

export function getRequiredVerificationCodeValidator(
  length: number,
  messages: VerificationCodeMessages = {
    required: DEFAULT_VALIDATION_MESSAGES.codeRequired,
    invalid: DEFAULT_VALIDATION_MESSAGES.codeInvalid,
  },
) {
  return z
    .string({
      required_error: messages.required,
    })
    .length(length, messages.invalid)
    .regex(/^[a-zA-Z0-9]+$/, messages.invalid);
}
