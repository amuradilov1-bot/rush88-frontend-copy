/**
 * @jest-environment jsdom
 */
import { renderHook, act } from '@testing-library/react';
import { ApiError } from '@casino/api';
import { useErrorHandler } from './useErrorHandler';

const mockT = ((key: string, opts?: Record<string, unknown>) => {
  if (key === 'errors.AUTH_FAILED') return 'Invalid credentials';
  if (key === 'errors.UNKNOWN_ERROR')
    return 'An unexpected error occurred. Please try again later.';
  if (opts?.['defaultValue']) return opts['defaultValue'] as string;
  return key;
}) as unknown as import('i18next').TFunction;

describe('useErrorHandler', () => {
  it('calls onError with translated message for ApiError', () => {
    const onError = jest.fn();
    const { result } = renderHook(() => useErrorHandler({ t: mockT, onError }));

    const apiError = new ApiError('fail', 'AUTH_FAILED', 401);
    act(() => result.current.handleError(apiError));

    expect(onError).toHaveBeenCalledWith('Invalid credentials', apiError);
  });

  it('calls onError with UNKNOWN_ERROR for non-ApiError', () => {
    const onError = jest.fn();
    const { result } = renderHook(() => useErrorHandler({ t: mockT, onError }));

    const error = new Error('oops');
    act(() => result.current.handleError(error));

    expect(onError).toHaveBeenCalledWith(
      'An unexpected error occurred. Please try again later.',
      error,
    );
  });

  it('does not throw when onError is not provided', () => {
    const { result } = renderHook(() => useErrorHandler({ t: mockT }));

    expect(() =>
      act(() => result.current.handleError(new Error('oops'))),
    ).not.toThrow();
  });
});
