import { renderHook, act } from '@testing-library/react';
import { useStateWithSessionStorage } from './useStateWithSessionStorage';
import {
  getSessionItem,
  setSessionItem,
  removeSessionItem,
} from '@rush88/utils';

jest.mock('@rush88/utils', () => ({
  getSessionItem: jest.fn(),
  setSessionItem: jest.fn(),
  removeSessionItem: jest.fn(),
}));

const mockedGetSessionItem = getSessionItem as jest.Mock;
const mockedSetSessionItem = setSessionItem as jest.Mock;
const mockedRemoveSessionItem = removeSessionItem as jest.Mock;

describe('useStateWithSessionStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize from sessionStorage when key exists', () => {
    mockedGetSessionItem.mockReturnValue({ token: 'abc' });

    const { result } = renderHook(() =>
      useStateWithSessionStorage('key', undefined),
    );

    expect(result.current[0]).toEqual({ token: 'abc' });
    expect(mockedGetSessionItem).toHaveBeenCalledWith('key');
  });

  it('should fall back to default when key is missing', () => {
    mockedGetSessionItem.mockReturnValue(null);

    const { result } = renderHook(() =>
      useStateWithSessionStorage('key', 'fallback'),
    );

    expect(result.current[0]).toBe('fallback');
  });

  it('should update state and sessionStorage when set is called', () => {
    mockedGetSessionItem.mockReturnValue(null);

    const { result } = renderHook(() =>
      useStateWithSessionStorage<string>('key', 'fallback'),
    );

    act(() => {
      result.current[1]('new-value');
    });

    expect(result.current[0]).toBe('new-value');
    expect(mockedSetSessionItem).toHaveBeenCalledWith('key', 'new-value');
  });

  it('should reset to fallback and remove from sessionStorage when remove is called', () => {
    mockedGetSessionItem.mockReturnValue('stored');

    const { result } = renderHook(() =>
      useStateWithSessionStorage('key', 'fallback'),
    );

    expect(result.current[0]).toBe('stored');

    act(() => {
      result.current[2]();
    });

    expect(result.current[0]).toBe('fallback');
    expect(mockedRemoveSessionItem).toHaveBeenCalledWith('key');
  });
});
