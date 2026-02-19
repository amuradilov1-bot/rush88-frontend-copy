import { ApiError, isApiError } from './ApiError';

describe('ApiError', () => {
  it('creates error with properties', () => {
    const error = new ApiError('Test message', 'TEST_CODE', 400);
    expect(error.message).toBe('Test message');
    expect(error.code).toBe('TEST_CODE');
    expect(error.status).toBe(400);
    expect(error.name).toBe('ApiError');
    expect(error).toBeInstanceOf(Error);
  });

  it('stores response when provided', () => {
    const response = {
      message: 'Server error',
      type: 'ServerError',
      code: 'ERR_500',
    };
    const error = new ApiError('Failed', 'SERVER_ERROR', 500, response);
    expect(error.response).toEqual(response);
  });

  it('has undefined response when not provided', () => {
    const error = new ApiError('Test', 'CODE', 400);
    expect(error.response).toBeUndefined();
  });

  it('stores response with debug info', () => {
    const response = {
      message: 'Error',
      debug: {
        exception: 'Exception',
        file: 'test.ts',
        line: 42,
        trace: ['a', 'b'],
      },
    };
    const error = new ApiError('Debug error', 'DEBUG', 500, response);
    expect(error.response?.debug?.exception).toBe('Exception');
    expect(error.response?.debug?.trace).toEqual(['a', 'b']);
  });

  it('can be caught as Error', () => {
    const caught = (() => {
      try {
        throw new ApiError('Test', 'CODE', 400);
      } catch (e) {
        return e;
      }
    })();
    expect(caught).toBeInstanceOf(Error);
    expect(caught).toBeInstanceOf(ApiError);
  });

  it('handles edge cases', () => {
    const error = new ApiError('', 'EMPTY', 0);
    expect(error.message).toBe('');
    expect(error.status).toBe(0);
  });
});

describe('isApiError', () => {
  it('returns true for ApiError instances', () => {
    const error = new ApiError('test', 'TEST_CODE', 400);
    expect(isApiError(error)).toBe(true);
  });

  it('returns false for generic Error instances', () => {
    expect(isApiError(new Error('test'))).toBe(false);
  });

  it('returns false for non-error values', () => {
    expect(isApiError(null)).toBe(false);
    expect(isApiError(undefined)).toBe(false);
    expect(isApiError('string')).toBe(false);
    expect(isApiError(42)).toBe(false);
    expect(isApiError({})).toBe(false);
  });
});
