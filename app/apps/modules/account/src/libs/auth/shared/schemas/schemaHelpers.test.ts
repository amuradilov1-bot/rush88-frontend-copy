jest.mock('libphonenumber-js', () => ({
  isValidPhoneNumber: jest.fn(),
}));

import { isValidPhoneNumber } from 'libphonenumber-js';
import {
  getPasswordSchema,
  getOptionalPasswordSchema,
  getEmailSchema,
  getPhoneSchema,
} from './schemaHelpers';
import { DEFAULT_VALIDATION_MESSAGES } from './validationMessages';

const mockIsValidPhoneNumber = isValidPhoneNumber as jest.Mock;

describe('schemaHelpers', () => {
  beforeEach(() => {
    mockIsValidPhoneNumber.mockReset();
  });

  describe('getPasswordSchema', () => {
    describe('with default messages', () => {
      const schema = getPasswordSchema();

      describe('valid passwords', () => {
        const validPasswords = [
          'password',
          '12345678',
          'abcdefgh',
          'Password123!',
          'a very long password with spaces',
        ];

        it.each(validPasswords)('should pass validation for "%s"', password => {
          const result = schema.safeParse(password);
          expect(result.success).toBe(true);
        });
      });

      describe('invalid passwords', () => {
        it('should fail for password shorter than 8 characters', () => {
          const result = schema.safeParse('short');
          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.passwordMin,
            );
          }
        });

        it('should fail for empty string', () => {
          const result = schema.safeParse('');
          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.passwordMin,
            );
          }
        });

        it('should fail for undefined with required message', () => {
          const result = schema.safeParse(undefined);
          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.passwordRequired,
            );
          }
        });
      });
    });
  });

  describe('getOptionalPasswordSchema', () => {
    describe('with default messages', () => {
      const schema = getOptionalPasswordSchema();

      describe('valid values', () => {
        it('should pass validation for valid password (8+ characters)', () => {
          const result = schema.safeParse('validpassword123');
          expect(result.success).toBe(true);
        });

        it('should pass validation for undefined', () => {
          const result = schema.safeParse(undefined);
          expect(result.success).toBe(true);
        });

        it('should pass validation for empty string', () => {
          const result = schema.safeParse('');
          expect(result.success).toBe(true);
        });
      });

      describe('invalid values', () => {
        it('should fail for password shorter than 8 characters (not empty)', () => {
          const result = schema.safeParse('short');
          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.passwordMin,
            );
          }
        });

        it('should fail for 7 character password', () => {
          const result = schema.safeParse('1234567');
          expect(result.success).toBe(false);
        });
      });
    });
  });

  describe('getEmailSchema', () => {
    describe('with default messages', () => {
      const schema = getEmailSchema();

      describe('valid emails', () => {
        const validEmails = [
          'test@example.com',
          'user.name@domain.org',
          'user+tag@example.co.uk',
          'a@b.co',
        ];

        it.each(validEmails)('should pass validation for "%s"', email => {
          const result = schema.safeParse(email);
          expect(result.success).toBe(true);
        });
      });

      describe('invalid emails', () => {
        it('should fail for invalid email format', () => {
          const result = schema.safeParse('not-an-email');
          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.emailInvalid,
            );
          }
        });

        it('should fail for empty string with invalid message', () => {
          const result = schema.safeParse('');
          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.emailInvalid,
            );
          }
        });

        it('should fail for undefined with required message', () => {
          const result = schema.safeParse(undefined);
          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.emailRequired,
            );
          }
        });
      });
    });
  });

  describe('getPhoneSchema', () => {
    describe('with default messages', () => {
      describe('valid phones', () => {
        it('should pass validation when phone is valid', () => {
          mockIsValidPhoneNumber.mockReturnValue(true);
          const schema = getPhoneSchema();

          const result = schema.safeParse('+1234567890');

          expect(result.success).toBe(true);
          expect(mockIsValidPhoneNumber).toHaveBeenCalledWith('+1234567890');
        });
      });

      describe('invalid phones', () => {
        it('should fail with invalid message when phone format is invalid', () => {
          mockIsValidPhoneNumber.mockReturnValue(false);
          const schema = getPhoneSchema();

          const result = schema.safeParse('invalid-phone');

          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.phoneInvalid,
            );
          }
        });

        it('should call isValidPhoneNumber with the provided value', () => {
          mockIsValidPhoneNumber.mockReturnValue(false);
          const schema = getPhoneSchema();

          schema.safeParse('test-number');

          expect(mockIsValidPhoneNumber).toHaveBeenCalledWith('test-number');
        });
      });

      describe('required validation', () => {
        it('should fail with required message for empty string', () => {
          const schema = getPhoneSchema();

          const result = schema.safeParse('');

          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.phoneRequired,
            );
          }
        });
      });
    });
  });
});
