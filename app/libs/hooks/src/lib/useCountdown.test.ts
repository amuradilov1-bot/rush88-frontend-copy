import { renderHook, act } from '@testing-library/react';
import { useCountdown } from './useCountdown';

describe('useCountdown', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should initialize with correct state', () => {
    const { result } = renderHook(() => useCountdown(10));

    expect(result.current.seconds).toBe(10);
    expect(result.current.isFinished).toBe(false);
  });

  it('should decrement seconds every second', () => {
    const { result } = renderHook(() => useCountdown(10));

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(result.current.seconds).toBe(9);
    expect(result.current.isFinished).toBe(false);

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(result.current.seconds).toBe(8);
  });

  it('should stop at zero and set isFinished to true', () => {
    const { result } = renderHook(() => useCountdown(3));

    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(result.current.seconds).toBe(0);
    expect(result.current.isFinished).toBe(true);

    // Should not go below zero
    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(result.current.seconds).toBe(0);
    expect(result.current.isFinished).toBe(true);
  });

  it('should restart countdown when restart is called', () => {
    const { result } = renderHook(() => useCountdown(5));

    // Count down to zero
    act(() => {
      jest.advanceTimersByTime(5000);
    });

    expect(result.current.seconds).toBe(0);
    expect(result.current.isFinished).toBe(true);

    act(() => {
      result.current.restart();
    });

    expect(result.current.seconds).toBe(5);
    expect(result.current.isFinished).toBe(false);

    // Verify countdown resumes
    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(result.current.seconds).toBe(3);
  });

  it('should clear interval on unmount', () => {
    const { unmount } = renderHook(() => useCountdown(10));

    unmount();

    expect(jest.getTimerCount()).toBe(0);
  });

  it('should handle initialSeconds of 0', () => {
    const { result } = renderHook(() => useCountdown(0));

    expect(result.current.seconds).toBe(0);
    expect(result.current.isFinished).toBe(true);
  });
});
