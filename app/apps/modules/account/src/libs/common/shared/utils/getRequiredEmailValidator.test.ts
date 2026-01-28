import { getRequiredEmailValidator } from './getRequiredEmailValidator';
import { DEFAULT_VALIDATION_MESSAGES } from '../../../auth/shared/schemas';

describe('getRequiredEmailValidator', () => {
  describe('with default messages', () => {
    const schema = getRequiredEmailValidator();

    describe('valid emails', () => {
      const validEmails = [
        'user@example.com',
        'user.name@example.com',
        'user+tag@example.com',
        'user@subdomain.example.com',
        'user123@example.co.uk',
        'a@b.co',
      ];

      it.each(validEmails)(
        'should pass validation for "%s"',
        (email: string) => {
          const result = schema.safeParse(email);
          expect(result.success).toBe(true);
        },
      );
    });

    describe('invalid emails', () => {
      it('should fail for email without @', () => {
        const result = schema.safeParse('userexample.com');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            DEFAULT_VALIDATION_MESSAGES.emailInvalid,
          );
        }
      });

      it('should fail for email without domain', () => {
        const result = schema.safeParse('user@');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            DEFAULT_VALIDATION_MESSAGES.emailInvalid,
          );
        }
      });

      it('should fail for email with spaces', () => {
        const result = schema.safeParse('user @example.com');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            DEFAULT_VALIDATION_MESSAGES.emailInvalid,
          );
        }
      });

      it('should fail for empty string', () => {
        const result = schema.safeParse('');
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            DEFAULT_VALIDATION_MESSAGES.emailInvalid,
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
            DEFAULT_VALIDATION_MESSAGES.emailRequired,
          );
        }
      });
    });
  });
});
