jest.mock('libphonenumber-js', () => ({
  isValidPhoneNumber: jest.fn(value => value === '+1234567890'),
}));

import { AuthLoginMethod } from '@rush88/api';
import { signUpSchema } from './signUpSchema';
import { DEFAULT_VALIDATION_MESSAGES } from './validationMessages';

describe('signUpSchema', () => {
  describe('email mode', () => {
    const createEmailSchema = () =>
      signUpSchema({ loginMethod: AuthLoginMethod.email });

    describe('valid data', () => {
      it('should pass validation for valid email and valid password', () => {
        const schema = createEmailSchema();

        const result = schema.safeParse({
          email: 'test@example.com',
          password: 'password123',
        });

        expect(result.success).toBe(true);
      });

      it('should pass validation with optional phone and countryCode fields', () => {
        const schema = createEmailSchema();

        const result = schema.safeParse({
          email: 'user@domain.org',
          password: 'securepassword',
          phone: '+1234567890',
          countryCode: 'US',
        });

        expect(result.success).toBe(true);
      });
    });

    describe('invalid email', () => {
      it('should fail with email invalid message for invalid email format', () => {
        const schema = createEmailSchema();

        const result = schema.safeParse({
          email: 'not-an-email',
          password: 'password123',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const emailError = result.error.issues.find(
            issue => issue.path[0] === 'email',
          );
          expect(emailError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.emailInvalid,
          );
        }
      });

      it('should fail with email required message for undefined email', () => {
        const schema = createEmailSchema();

        const result = schema.safeParse({
          password: 'password123',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const emailError = result.error.issues.find(
            issue => issue.path[0] === 'email',
          );
          expect(emailError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.emailRequired,
          );
        }
      });
    });

    describe('invalid password', () => {
      it('should fail with password min message for short password', () => {
        const schema = createEmailSchema();

        const result = schema.safeParse({
          email: 'test@example.com',
          password: 'short',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const passwordError = result.error.issues.find(
            issue => issue.path[0] === 'password',
          );
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordMin,
          );
        }
      });

      it('should fail with password required message for missing password', () => {
        const schema = createEmailSchema();

        const result = schema.safeParse({
          email: 'test@example.com',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const passwordError = result.error.issues.find(
            issue => issue.path[0] === 'password',
          );
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordRequired,
          );
        }
      });
    });

    describe('multiple validation errors', () => {
      it('should return errors for both invalid email and missing password', () => {
        const schema = createEmailSchema();

        const result = schema.safeParse({
          email: 'invalid-email',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues.length).toBeGreaterThanOrEqual(2);

          const emailError = result.error.issues.find(
            issue => issue.path[0] === 'email',
          );
          const passwordError = result.error.issues.find(
            issue => issue.path[0] === 'password',
          );

          expect(emailError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.emailInvalid,
          );
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordRequired,
          );
        }
      });
    });
  });

  describe('phone mode', () => {
    const createPhoneSchema = () =>
      signUpSchema({ loginMethod: AuthLoginMethod.phone });

    describe('valid data', () => {
      it('should pass validation for valid phone, countryCode, and password', () => {
        const schema = createPhoneSchema();

        const result = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
          password: 'password123',
        });

        expect(result.success).toBe(true);
      });

      it('should pass validation with optional email field', () => {
        const schema = createPhoneSchema();

        const result = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'PH',
          password: 'securepassword',
          email: 'optional@email.com',
        });

        expect(result.success).toBe(true);
      });
    });

    describe('invalid phone', () => {
      it('should fail with phone invalid message for invalid phone number', () => {
        const schema = createPhoneSchema();

        const result = schema.safeParse({
          phone: 'invalid-phone',
          countryCode: 'US',
          password: 'password123',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const phoneError = result.error.issues.find(
            issue => issue.path[0] === 'phone',
          );
          expect(phoneError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.phoneInvalid,
          );
        }
      });

      it('should fail with phone required message for empty phone', () => {
        const schema = createPhoneSchema();

        const result = schema.safeParse({
          phone: '',
          countryCode: 'US',
          password: 'password123',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const phoneError = result.error.issues.find(
            issue => issue.path[0] === 'phone',
          );
          expect(phoneError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.phoneRequired,
          );
        }
      });
    });

    describe('invalid countryCode', () => {
      it('should fail with countryCode required message for missing countryCode', () => {
        const schema = createPhoneSchema();

        const result = schema.safeParse({
          phone: '+1234567890',
          password: 'password123',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const countryCodeError = result.error.issues.find(
            issue => issue.path[0] === 'countryCode',
          );
          expect(countryCodeError).toBeDefined();
        }
      });

      it('should fail with countryCode required message for short countryCode', () => {
        const schema = createPhoneSchema();

        const result = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'U',
          password: 'password123',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const countryCodeError = result.error.issues.find(
            issue => issue.path[0] === 'countryCode',
          );
          expect(countryCodeError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.countryCodeRequired,
          );
        }
      });
    });

    describe('invalid password', () => {
      it('should fail with password min message for short password', () => {
        const schema = createPhoneSchema();

        const result = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
          password: 'short',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const passwordError = result.error.issues.find(
            issue => issue.path[0] === 'password',
          );
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordMin,
          );
        }
      });

      it('should fail with password required message for missing password', () => {
        const schema = createPhoneSchema();

        const result = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          const passwordError = result.error.issues.find(
            issue => issue.path[0] === 'password',
          );
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordRequired,
          );
        }
      });
    });

    describe('multiple validation errors', () => {
      it('should return errors for invalid phone, missing countryCode, and missing password', () => {
        const schema = createPhoneSchema();

        const result = schema.safeParse({
          phone: '',
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues.length).toBeGreaterThanOrEqual(3);

          const phoneError = result.error.issues.find(
            issue => issue.path[0] === 'phone',
          );
          const countryCodeError = result.error.issues.find(
            issue => issue.path[0] === 'countryCode',
          );
          const passwordError = result.error.issues.find(
            issue => issue.path[0] === 'password',
          );

          expect(phoneError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.phoneRequired,
          );
          expect(countryCodeError).toBeDefined();
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordRequired,
          );
        }
      });
    });
  });
});
