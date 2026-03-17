import { z } from 'zod';
import { DEFAULT_VALIDATION_MESSAGES } from '@/libs/auth/shared/schemas/validationMessages';
import { isValidPhoneNumber } from '@casino/utils';

export const getRequiredPhoneValidator = (messages?: {
  required?: string;
  invalid?: string;
}) =>
  z
    .string()
    .min(1, messages?.required ?? DEFAULT_VALIDATION_MESSAGES.phoneRequired)
    .refine(
      isValidPhoneNumber,
      messages?.invalid ?? DEFAULT_VALIDATION_MESSAGES.phoneInvalid,
    );
