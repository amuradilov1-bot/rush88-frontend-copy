jest.mock('libphonenumber-js', () => ({
  isValidPhoneNumber: jest.fn((value: string) => value === '+1234567890'),
}));

import { signInSchema } from './signInSchema';
import { AuthSigningProcessMethod } from '../types';
import { AuthLoginMethod } from '@rush88/api';
import { DEFAULT_VALIDATION_MESSAGES } from './validationMessages';

describe('signInSchema', () => {
  describe('password method', () => {
    describe('email login', () => {
      const createSchema = () =>
        signInSchema({
          loginMethod: AuthLoginMethod.email,
          signingProcessMethod: AuthSigningProcessMethod.password,
        });

      describe('valid data', () => {
        it('should pass validation for valid email and valid password', () => {
          const schema = createSchema();

          const result = schema.safeParse({
            email: 'test@example.com',
            password: 'password123',
          });

          expect(result.success).toBe(true);
        });
      });

      describe('missing password', () => {
        it('should fail with password required message for missing password', () => {
          const schema = createSchema();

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

        it('should fail with password min message for short password', () => {
          const schema = createSchema();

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
      });
    });

    describe('phone login', () => {
      const createSchema = () =>
        signInSchema({
          loginMethod: AuthLoginMethod.phone,
          signingProcessMethod: AuthSigningProcessMethod.password,
        });

      describe('valid data', () => {
        it('should pass validation for valid phone, countryCode, and password', () => {
          const schema = createSchema();

          const result = schema.safeParse({
            phone: '+1234567890',
            countryCode: 'US',
            password: 'password123',
          });

          expect(result.success).toBe(true);
        });
      });

      describe('missing password', () => {
        it('should fail with password required message for missing password', () => {
          const schema = createSchema();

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

        it('should fail with password min message for short password', () => {
          const schema = createSchema();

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
      });
    });
  });

  describe('OTP method', () => {
    describe('email login', () => {
      const createSchema = () =>
        signInSchema({
          loginMethod: AuthLoginMethod.email,
          signingProcessMethod: AuthSigningProcessMethod.otp,
        });

      describe('password is optional', () => {
        it('should pass validation for valid email without password', () => {
          const schema = createSchema();

          const result = schema.safeParse({
            email: 'test@example.com',
          });

          expect(result.success).toBe(true);
        });

        it('should pass validation for valid email with empty password string', () => {
          const schema = createSchema();

          const result = schema.safeParse({
            email: 'test@example.com',
            password: '',
          });

          expect(result.success).toBe(true);
        });
      });
    });

    describe('phone login', () => {
      const createSchema = () =>
        signInSchema({
          loginMethod: AuthLoginMethod.phone,
          signingProcessMethod: AuthSigningProcessMethod.otp,
        });

      describe('password is optional', () => {
        it('should pass validation for valid phone and countryCode without password', () => {
          const schema = createSchema();

          const result = schema.safeParse({
            phone: '+1234567890',
            countryCode: 'US',
          });

          expect(result.success).toBe(true);
        });

        it('should pass validation for valid phone and countryCode with empty password', () => {
          const schema = createSchema();

          const result = schema.safeParse({
            phone: '+1234567890',
            countryCode: 'US',
            password: '',
          });

          expect(result.success).toBe(true);
        });
      });
    });
  });
});
