import { ApiError } from '@rush88/api';
import { getErrorMessage } from './getErrorMessage';

const mockT = ((key: string, opts?: Record<string, unknown>) => {
  if (opts?.['ns'] !== 'errors') return key;
  if (key === 'errors.AUTH_FAILED') return 'Invalid credentials';
  if (key === 'errors.VALIDATION_ERROR')
    return `The ${opts?.['contact'] ?? ''} has already been taken`;
  if (key === 'errors.UNKNOWN_ERROR')
    return 'An unexpected error occurred. Please try again later.';
  if (key === 'errors.NONEXISTENT' && opts?.['defaultValue'])
    return opts['defaultValue'] as string;
  return key;
}) as unknown as import('i18next').TFunction;

describe('getErrorMessage', () => {
  it('returns translated message for ApiError', () => {
    const error = new ApiError('fail', 'AUTH_FAILED', 401);
    expect(getErrorMessage(error, mockT)).toBe('Invalid credentials');
  });

  it('passes interpolation values to the translation function', () => {
    const error = new ApiError('fail', 'VALIDATION_ERROR', 422);
    expect(getErrorMessage(error, mockT, { contact: 'email' })).toBe(
      'The email has already been taken',
    );
  });

  it('returns UNKNOWN_ERROR for non-ApiError', () => {
    expect(getErrorMessage(new Error('oops'), mockT)).toBe(
      'An unexpected error occurred. Please try again later.',
    );
  });

  it('returns UNKNOWN_ERROR for null/undefined', () => {
    expect(getErrorMessage(null, mockT)).toBe(
      'An unexpected error occurred. Please try again later.',
    );
  });
});
