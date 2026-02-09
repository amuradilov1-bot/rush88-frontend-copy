jest.mock('libphonenumber-js', () => ({
  isValidPhoneNumber: jest.fn(value => value === '+1234567890'),
}));

import { authSchema } from './auth.schema';
import { AuthMode, AuthSigningProcessMethod } from '../types';
import { DEFAULT_VALIDATION_MESSAGES } from './validationMessages';
import { AuthLoginMethod } from '@rush88/api';

describe('authSchema', () => {
  describe('signIn mode', () => {
    describe('password method', () => {
      it('should return signInSchema with password required for email login', () => {
        const schema = authSchema({
          mode: AuthMode.signIn,
          loginMethod: AuthLoginMethod.email,
          signingProcessMethod: AuthSigningProcessMethod.password,
        });

        // Valid data should pass
        const validResult = schema.safeParse({
          email: 'test@example.com',
          password: 'password123',
        });
        expect(validResult.success).toBe(true);

        // Missing password should fail with passwordRequired
        const missingPasswordResult = schema.safeParse({
          email: 'test@example.com',
        });
        expect(missingPasswordResult.success).toBe(false);
        if (!missingPasswordResult.success) {
          const passwordError = missingPasswordResult.error.issues.find(
            issue => issue.path[0] === 'password',
          );
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordRequired,
          );
        }
      });

      it('should return signInSchema with password required for phone login', () => {
        const schema = authSchema({
          mode: AuthMode.signIn,
          loginMethod: AuthLoginMethod.phone,
          signingProcessMethod: AuthSigningProcessMethod.password,
        });

        // Valid data should pass
        const validResult = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
          password: 'password123',
        });
        expect(validResult.success).toBe(true);

        // Missing password should fail with passwordRequired
        const missingPasswordResult = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
        });
        expect(missingPasswordResult.success).toBe(false);
        if (!missingPasswordResult.success) {
          const passwordError = missingPasswordResult.error.issues.find(
            issue => issue.path[0] === 'password',
          );
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordRequired,
          );
        }
      });
    });

    describe('OTP method', () => {
      it('should return signInSchema with password optional for email login', () => {
        const schema = authSchema({
          mode: AuthMode.signIn,
          loginMethod: AuthLoginMethod.email,
          signingProcessMethod: AuthSigningProcessMethod.otp,
        });

        // Without password should pass
        const withoutPasswordResult = schema.safeParse({
          email: 'test@example.com',
        });
        expect(withoutPasswordResult.success).toBe(true);

        // With empty password should pass
        const emptyPasswordResult = schema.safeParse({
          email: 'test@example.com',
          password: '',
        });
        expect(emptyPasswordResult.success).toBe(true);

        // With valid password should pass
        const withPasswordResult = schema.safeParse({
          email: 'test@example.com',
          password: 'password123',
        });
        expect(withPasswordResult.success).toBe(true);
      });

      it('should return signInSchema with password optional for phone login', () => {
        const schema = authSchema({
          mode: AuthMode.signIn,
          loginMethod: AuthLoginMethod.phone,
          signingProcessMethod: AuthSigningProcessMethod.otp,
        });

        // Without password should pass
        const withoutPasswordResult = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
        });
        expect(withoutPasswordResult.success).toBe(true);

        // With empty password should pass
        const emptyPasswordResult = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
          password: '',
        });
        expect(emptyPasswordResult.success).toBe(true);

        // With valid password should pass
        const withPasswordResult = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
          password: 'password123',
        });
        expect(withPasswordResult.success).toBe(true);
      });
    });
  });

  describe('signUp mode', () => {
    describe('password always required', () => {
      it('should return signUpSchema with password required for email login', () => {
        const schema = authSchema({
          mode: AuthMode.signUp,
          loginMethod: AuthLoginMethod.email,
          signingProcessMethod: AuthSigningProcessMethod.password,
        });

        // Valid data should pass
        const validResult = schema.safeParse({
          email: 'test@example.com',
          password: 'password123',
        });
        expect(validResult.success).toBe(true);

        // Missing password should fail with passwordRequired
        const missingPasswordResult = schema.safeParse({
          email: 'test@example.com',
        });
        expect(missingPasswordResult.success).toBe(false);
        if (!missingPasswordResult.success) {
          const passwordError = missingPasswordResult.error.issues.find(
            issue => issue.path[0] === 'password',
          );
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordRequired,
          );
        }
      });

      it('should return signUpSchema with password required for phone login', () => {
        const schema = authSchema({
          mode: AuthMode.signUp,
          loginMethod: AuthLoginMethod.phone,
          signingProcessMethod: AuthSigningProcessMethod.password,
        });

        // Valid data should pass
        const validResult = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
          password: 'password123',
        });
        expect(validResult.success).toBe(true);

        // Missing password should fail with passwordRequired
        const missingPasswordResult = schema.safeParse({
          phone: '+1234567890',
          countryCode: 'US',
        });
        expect(missingPasswordResult.success).toBe(false);
        if (!missingPasswordResult.success) {
          const passwordError = missingPasswordResult.error.issues.find(
            issue => issue.path[0] === 'password',
          );
          expect(passwordError?.message).toBe(
            DEFAULT_VALIDATION_MESSAGES.passwordRequired,
          );
        }
      });
    });
  });
});
