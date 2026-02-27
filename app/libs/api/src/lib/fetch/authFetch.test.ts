import { authFetch, authFetchWithRetry } from './authFetch';
import { fetchWrapper } from './fetchWrapper';
import { refreshAccessToken } from '../queries';
import { ApiError } from '../errors';

jest.mock('./fetchWrapper', () => ({ fetchWrapper: jest.fn() }));
jest.mock('../queries', () => ({ refreshAccessToken: jest.fn() }));
jest.mock('next/navigation', () => ({ redirect: jest.fn() }));
jest.mock('next-auth/react', () => ({ signOut: jest.fn() }));
jest.mock('next/headers', () => ({ headers: jest.fn().mockResolvedValue({}) }));
jest.mock('@rush88/utils', () => ({
  AUTH_ROUTES: { LOGOUT: '/logout', LOGIN: '/login' },
  getOriginFromHeaders: jest.fn().mockReturnValue('http://localhost'),
}));

const mockFetchWrapper = fetchWrapper as jest.MockedFunction<
  typeof fetchWrapper
>;
const mockRefreshAccessToken = refreshAccessToken as jest.MockedFunction<
  typeof refreshAccessToken
>;

const make401Error = () => new ApiError('Unauthorized', 'UNAUTHORIZED', 401);

// Use object spread so explicit null overrides win (null ?? 'default' would return 'default')
const makeTokenProvider = (
  overrides: {
    accessToken?: string | null;
    refreshToken?: string | null;
    onTokenRefreshed?: jest.Mock;
  } = {},
) => {
  const opts = {
    accessToken: 'access-token' as string | null,
    refreshToken: 'refresh-token' as string | null,
    ...overrides,
  };
  return {
    getAccessToken: jest.fn().mockResolvedValue(opts.accessToken),
    getRefreshToken: jest.fn().mockResolvedValue(opts.refreshToken),
    onTokenRefreshed:
      overrides.onTokenRefreshed ?? jest.fn().mockResolvedValue(undefined),
  };
};

// setImmediate flushes all pending microtasks before running
const flushPromises = () => new Promise<void>(resolve => setImmediate(resolve));

describe('authFetch', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls fetchWrapper without Authorization when no tokenProvider', async () => {
    mockFetchWrapper.mockResolvedValue({ data: 'result' });

    await authFetch('/api/test');

    expect(mockFetchWrapper).toHaveBeenCalledWith(
      '/api/test',
      expect.objectContaining({
        headers: expect.not.objectContaining({
          Authorization: expect.anything(),
        }),
      }),
    );
  });

  it('calls fetchWrapper without Authorization when getAccessToken returns null', async () => {
    mockFetchWrapper.mockResolvedValue({ data: 'result' });
    const tokenProvider = makeTokenProvider({ accessToken: null });

    await authFetch('/api/test', { tokenProvider });

    expect(mockFetchWrapper).toHaveBeenCalledWith(
      '/api/test',
      expect.objectContaining({
        headers: expect.not.objectContaining({
          Authorization: expect.anything(),
        }),
      }),
    );
  });

  it('calls fetchWrapper with Authorization: Bearer <token> when token present', async () => {
    mockFetchWrapper.mockResolvedValue({ data: 'result' });
    const tokenProvider = makeTokenProvider({ accessToken: 'my-token' });

    await authFetch('/api/test', { tokenProvider });

    expect(mockFetchWrapper).toHaveBeenCalledWith(
      '/api/test',
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'Bearer my-token' }),
      }),
    );
  });

  it('returns fetchWrapper result', async () => {
    const data = { id: 1, name: 'test' };
    mockFetchWrapper.mockResolvedValue(data);

    const result = await authFetch('/api/test');

    expect(result).toEqual(data);
  });

  it('passes method, body, and custom headers through to fetchWrapper', async () => {
    mockFetchWrapper.mockResolvedValue({});

    await authFetch('/api/test', {
      method: 'POST',
      body: { key: 'value' },
      headers: { 'X-Custom': 'header' },
    });

    expect(mockFetchWrapper).toHaveBeenCalledWith(
      '/api/test',
      expect.objectContaining({
        method: 'POST',
        body: { key: 'value' },
        headers: expect.objectContaining({ 'X-Custom': 'header' }),
      }),
    );
  });
});

describe('authFetchWithRetry', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Provide window.location.origin for client-side handleAuthFailure
    (global as Record<string, unknown>).window = {
      location: { origin: 'http://localhost' },
    };
  });

  afterEach(() => {
    delete (global as Record<string, unknown>).window;
  });

  it('returns result on 200', async () => {
    const data = { id: 1 };
    mockFetchWrapper.mockResolvedValue(data);

    const result = await authFetchWithRetry('/api/test');

    expect(result).toEqual(data);
  });

  it('re-throws non-ApiError errors', async () => {
    const error = new Error('network error');
    mockFetchWrapper.mockRejectedValue(error);

    await expect(authFetchWithRetry('/api/test')).rejects.toThrow(
      'network error',
    );
  });

  it('re-throws ApiError with non-401 status', async () => {
    const error = new ApiError('Forbidden', 'FORBIDDEN', 403);
    mockFetchWrapper.mockRejectedValue(error);

    await expect(authFetchWithRetry('/api/test')).rejects.toMatchObject({
      status: 403,
    });
  });

  it('re-throws 401 ApiError when no tokenProvider', async () => {
    mockFetchWrapper.mockRejectedValue(make401Error());

    await expect(authFetchWithRetry('/api/test')).rejects.toMatchObject({
      status: 401,
    });
  });

  it('returns undefined and calls signOut (client) when getRefreshToken returns null', async () => {
    const { signOut } = await import('next-auth/react');
    const mockSignOut = signOut as jest.Mock;

    mockFetchWrapper.mockRejectedValue(make401Error());
    const tokenProvider = makeTokenProvider({ refreshToken: null });

    const result = await authFetchWithRetry('/api/test', { tokenProvider });
    await flushPromises();

    expect(result).toBeUndefined();
    expect(mockSignOut).toHaveBeenCalledWith(
      expect.objectContaining({ redirect: true }),
    );
  });

  it('returns undefined and calls signOut (client) when refreshAccessToken returns null', async () => {
    const { signOut } = await import('next-auth/react');
    const mockSignOut = signOut as jest.Mock;

    mockFetchWrapper.mockRejectedValue(make401Error());
    mockRefreshAccessToken.mockResolvedValue(null);
    const tokenProvider = makeTokenProvider();

    const result = await authFetchWithRetry('/api/test', { tokenProvider });
    await flushPromises();

    expect(result).toBeUndefined();
    expect(mockSignOut).toHaveBeenCalledWith(
      expect.objectContaining({ redirect: true }),
    );
  });

  it('calls onTokenRefreshed with new tokens after successful refresh', async () => {
    const newTokens = {
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
      expiresIn: 3600,
      sessionUuid: 'session-uuid',
      tokenType: 'Bearer',
      accessTokenExpires: Date.now() + 3600000,
    };
    mockFetchWrapper
      .mockRejectedValueOnce(make401Error())
      .mockResolvedValueOnce({ data: 'retried' });
    mockRefreshAccessToken.mockResolvedValue(newTokens);
    const onTokenRefreshed = jest.fn().mockResolvedValue(undefined);
    const tokenProvider = makeTokenProvider({ onTokenRefreshed });

    await authFetchWithRetry('/api/test', { tokenProvider });

    expect(onTokenRefreshed).toHaveBeenCalledWith(newTokens);
  });

  it('retries with new access token and returns retry result', async () => {
    const newTokens = {
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
      expiresIn: 3600,
      sessionUuid: 'session-uuid',
      tokenType: 'Bearer',
      accessTokenExpires: Date.now() + 3600000,
    };
    const retryData = { data: 'retried' };
    mockFetchWrapper
      .mockRejectedValueOnce(make401Error())
      .mockResolvedValueOnce(retryData);
    mockRefreshAccessToken.mockResolvedValue(newTokens);
    const tokenProvider = makeTokenProvider();

    const result = await authFetchWithRetry('/api/test', { tokenProvider });

    expect(result).toEqual(retryData);
    expect(mockFetchWrapper).toHaveBeenCalledTimes(2);
    expect(mockFetchWrapper).toHaveBeenNthCalledWith(
      2,
      '/api/test',
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer new-access-token',
        }),
      }),
    );
  });

  it('calls redirect (server) when getRefreshToken returns null', async () => {
    const { redirect } = await import('next/navigation');
    const mockRedirect = redirect as unknown as jest.Mock;

    mockFetchWrapper.mockRejectedValue(make401Error());
    const tokenProvider = makeTokenProvider({ refreshToken: null });

    const result = await authFetchWithRetry('/api/test', {
      tokenProvider,
      isServer: true,
    });
    await flushPromises();

    expect(result).toBeUndefined();
    expect(mockRedirect).toHaveBeenCalledWith('http://localhost/logout');
  });

  it('calls redirect (server) when refresh fails', async () => {
    const { redirect } = await import('next/navigation');
    const mockRedirect = redirect as unknown as jest.Mock;

    mockFetchWrapper.mockRejectedValue(make401Error());
    mockRefreshAccessToken.mockResolvedValue(null);
    const tokenProvider = makeTokenProvider();

    const result = await authFetchWithRetry('/api/test', {
      tokenProvider,
      isServer: true,
    });
    await flushPromises();

    expect(result).toBeUndefined();
    expect(mockRedirect).toHaveBeenCalledWith('http://localhost/logout');
  });
});
