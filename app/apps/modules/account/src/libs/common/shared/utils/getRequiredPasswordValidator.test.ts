import { getRequiredPasswordValidator } from './getRequiredPasswordValidator';
import { DEFAULT_VALIDATION_MESSAGES } from '@/libs/auth/shared/schemas';

describe('getRequiredPasswordValidator', () => {
  describe('with default messages', () => {
    const schema = getRequiredPasswordValidator();

    describe('valid passwords (meets all requirements)', () => {
      const validPasswords = [
        'Password1!',
        'Abcdefg1@',
        'MyP@ssw0rd',
        'Strong#Pass9',
        'C0mpl3x!ty',
      ];

      it.each(validPasswords)('should pass validation for "%s"', password => {
        const result = schema.safeParse(password);
        expect(result.success).toBe(true);
      });
    });

    describe('min 8 characters validation', () => {
      it('should fail for 7 character password', () => {
        const result = schema.safeParse('Abcd1!x');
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
    });

    describe('max 128 characters validation', () => {
      it('should fail for password exceeding 128 characters', () => {
        const longPassword = 'A1!' + 'a'.repeat(126);
        const result = schema.safeParse(longPassword);
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues.map(i => i.message)).toContain(
            DEFAULT_VALIDATION_MESSAGES.passwordMax,
          );
        }
      });

      it('should pass for password of exactly 128 characters', () => {
        const exact128 = 'A1!' + 'a'.repeat(125);
        expect(exact128.length).toBe(128);
        const result = schema.safeParse(exact128);
        expect(result.success).toBe(true);
      });
    });

    describe('uppercase letter validation', () => {
      it('should fail when no uppercase letter is present', () => {
        const result = schema.safeParse('password1!');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues.map(i => i.message)).toContain(
            DEFAULT_VALIDATION_MESSAGES.passwordUppercase,
          );
        }
      });
    });

    describe('lowercase letter validation', () => {
      it('should fail when no lowercase letter is present', () => {
        const result = schema.safeParse('PASSWORD1!');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues.map(i => i.message)).toContain(
            DEFAULT_VALIDATION_MESSAGES.passwordLowercase,
          );
        }
      });
    });

    describe('digit validation', () => {
      it('should fail when no digit is present', () => {
        const result = schema.safeParse('Password!a');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues.map(i => i.message)).toContain(
            DEFAULT_VALIDATION_MESSAGES.passwordDigit,
          );
        }
      });
    });

    describe('special character validation', () => {
      it('should fail when no special character is present', () => {
        const result = schema.safeParse('Password1a');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues.map(i => i.message)).toContain(
            DEFAULT_VALIDATION_MESSAGES.passwordSpecialChar,
          );
        }
      });
    });

    describe('required validation', () => {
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
