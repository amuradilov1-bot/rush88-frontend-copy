import { isValidPhoneNumber as isValidPhoneNumberOriginal } from 'libphonenumber-js';

export const isValidPhoneNumber: typeof isValidPhoneNumberOriginal = (
  ...args
) => isValidPhoneNumberOriginal(...args);
