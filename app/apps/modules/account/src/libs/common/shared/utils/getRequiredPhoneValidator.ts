import { z } from 'zod';
import { isValidPhoneNumber } from 'libphonenumber-js';
import { DEFAULT_VALIDATION_MESSAGES } from '../../../auth/shared/schemas/validationMessages';

export function getRequiredPhoneValidator(messages?: {
  required?: string;
  invalid?: string;
}) {
  return z
    .string()
    .min(1, messages?.required ?? DEFAULT_VALIDATION_MESSAGES.phoneRequired)
    .refine(
      isValidPhoneNumber,
      messages?.invalid ?? DEFAULT_VALIDATION_MESSAGES.phoneInvalid,
    );
}
