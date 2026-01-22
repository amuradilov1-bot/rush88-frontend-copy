import { z } from 'zod';

type PasswordValidationMessages = {
  required: string;
  minLength: string;
};

export function getRequiredPasswordValidator(
  messages: PasswordValidationMessages = {
    required: 'Password is required',
    minLength: 'Use at least 8 characters',
  },
) {
  return z
    .string({
      required_error: messages.required,
    })
    .min(8, messages.minLength);
}
