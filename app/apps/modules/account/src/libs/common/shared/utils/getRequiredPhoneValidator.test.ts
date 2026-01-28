import '@testing-library/jest-dom';

jest.mock('libphonenumber-js', () => ({
  isValidPhoneNumber: jest.fn(),
}));

import { isValidPhoneNumber } from 'libphonenumber-js';
import { getRequiredPhoneValidator } from './getRequiredPhoneValidator';
import { DEFAULT_VALIDATION_MESSAGES } from '../../../auth/shared/schemas';

const mockIsValidPhoneNumber = isValidPhoneNumber as jest.Mock;

describe('getRequiredPhoneValidator', () => {
  beforeEach(() => {
    mockIsValidPhoneNumber.mockReset();
  });

  describe('with default messages', () => {
    describe('valid phones', () => {
      it('should pass validation when phone is valid', () => {
        mockIsValidPhoneNumber.mockReturnValue(true);
        const schema = getRequiredPhoneValidator();

        const result = schema.safeParse('+1234567890');

        expect(result.success).toBe(true);
        expect(mockIsValidPhoneNumber).toHaveBeenCalledWith('+1234567890');
      });
    });

    describe('invalid phones', () => {
      it('should fail with invalid message when phone format is invalid', () => {
        mockIsValidPhoneNumber.mockReturnValue(false);
        const schema = getRequiredPhoneValidator();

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
        const schema = getRequiredPhoneValidator();

        schema.safeParse('test-number');

        expect(mockIsValidPhoneNumber).toHaveBeenCalledWith('test-number');
      });
    });

    describe('required validation', () => {
      it('should fail with required message for empty string', () => {
        const schema = getRequiredPhoneValidator();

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
