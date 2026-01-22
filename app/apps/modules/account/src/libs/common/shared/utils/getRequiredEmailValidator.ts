import { z } from 'zod';

type EmailValidationMessages = {
  required: string;
  invalid: string;
};

export function getRequiredEmailValidator(
  messages: EmailValidationMessages = {
    required: 'Email address is required',
    invalid: 'Enter a valid email address',
  },
) {
  return z
    .string({
      required_error: messages.required,
    })
    .email(messages.invalid);
}
