import {
  AuthenticationError,
  isAuthenticationError,
} from './AuthenticationError';

describe('AuthenticationError', () => {
  it('creates error with default message', () => {
    const error = new AuthenticationError();
    expect(error.message).toBe('Authentication failed');
    expect(error.name).toBe('AuthenticationError');
    expect(error).toBeInstanceOf(Error);
  });

  it('creates error with custom message', () => {
    const error = new AuthenticationError('Custom message');
    expect(error.message).toBe('Custom message');
  });
});

describe('isAuthenticationError', () => {
  it('returns true for AuthenticationError instances', () => {
    const error = new AuthenticationError();
    expect(isAuthenticationError(error)).toBe(true);
  });

  it('returns false for generic Error instances', () => {
    expect(isAuthenticationError(new Error('test'))).toBe(false);
  });

  it('returns false for non-error values', () => {
    expect(isAuthenticationError(null)).toBe(false);
    expect(isAuthenticationError(undefined)).toBe(false);
    expect(isAuthenticationError('string')).toBe(false);
    expect(isAuthenticationError(42)).toBe(false);
    expect(isAuthenticationError({})).toBe(false);
  });
});
