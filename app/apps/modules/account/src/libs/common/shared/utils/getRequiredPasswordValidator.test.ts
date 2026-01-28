import { getRequiredPasswordValidator } from './getRequiredPasswordValidator';
import { DEFAULT_VALIDATION_MESSAGES } from '../../../auth/shared/schemas';

describe('getRequiredPasswordValidator', () => {
  describe('with default messages', () => {
    const schema = getRequiredPasswordValidator();

    describe('min 8 characters validation', () => {
      describe('valid passwords (8+ characters)', () => {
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

      describe('invalid passwords (less than 8 characters)', () => {
        it('should fail for 7 character password', () => {
          const result = schema.safeParse('1234567');
          expect(result.success).toBe(false);
          if (!result.success) {
            expect(result.error.issues[0].message).toBe(
              DEFAULT_VALIDATION_MESSAGES.passwordMin,
            );
          }
        });

        it('should fail for 1 character password', () => {
          const result = schema.safeParse('a');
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
