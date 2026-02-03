import parsePhoneNumberOriginal from 'libphonenumber-js';

export const parsePhoneNumber: typeof parsePhoneNumberOriginal = (...args) =>
  parsePhoneNumberOriginal(...args);
