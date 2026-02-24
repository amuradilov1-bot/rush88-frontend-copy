import { fetchWrapper } from './fetchWrapper';
import { API_ERROR_CODES } from '../errors';

const mockFetchResponse = (status: number, body: unknown) => ({
  ok: status >= 200 && status < 300,
  status,
  json: jest.fn().mockResolvedValue(body),
});

describe('fetchWrapper', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {
      // no-op
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('success', () => {
    it('returns parsed JSON on 200 response', async () => {
      const data = { id: 1, name: 'test' };
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(mockFetchResponse(200, data) as unknown as Response);

      const result = await fetchWrapper('/api/test');

      expect(result).toEqual(data);
    });

    it('defaults to GET method', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(mockFetchResponse(200, {}) as unknown as Response);

      await fetchWrapper('/api/test');

      expect(fetch).toHaveBeenCalledWith(
        '/api/test',
        expect.objectContaining({ method: 'GET' }),
      );
    });

    it('sets Content-Type: application/json header', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(mockFetchResponse(200, {}) as unknown as Response);

      await fetchWrapper('/api/test');

      expect(fetch).toHaveBeenCalledWith(
        '/api/test',
        expect.objectContaining({
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
          }),
        }),
      );
    });

    it('merges custom headers with Content-Type', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(mockFetchResponse(200, {}) as unknown as Response);

      await fetchWrapper('/api/test', {
        headers: { Authorization: 'Bearer token' },
      });

      expect(fetch).toHaveBeenCalledWith(
        '/api/test',
        expect.objectContaining({
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
            Authorization: 'Bearer token',
          }),
        }),
      );
    });

    it('JSON-stringifies body when provided', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(mockFetchResponse(200, {}) as unknown as Response);
      const body = { key: 'value' };

      await fetchWrapper('/api/test', { body });

      expect(fetch).toHaveBeenCalledWith(
        '/api/test',
        expect.objectContaining({ body: JSON.stringify(body) }),
      );
    });

    it('sends undefined body when none provided', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(mockFetchResponse(200, {}) as unknown as Response);

      await fetchWrapper('/api/test');

      expect(fetch).toHaveBeenCalledWith(
        '/api/test',
        expect.objectContaining({ body: undefined }),
      );
    });
  });

  describe('HTTP errors', () => {
    it('throws ApiError with code from response.code field', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(
          mockFetchResponse(400, { code: 'MY_CODE' }) as unknown as Response,
        );

      await expect(fetchWrapper('/api/test')).rejects.toMatchObject({
        code: 'MY_CODE',
      });
    });

    it('throws ApiError with code from response.error field', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(
          mockFetchResponse(400, { error: 'MY_ERR' }) as unknown as Response,
        );

      await expect(fetchWrapper('/api/test')).rejects.toMatchObject({
        code: 'MY_ERR',
      });
    });

    it('throws ApiError with code from response.message field', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(
          mockFetchResponse(400, { message: 'msg' }) as unknown as Response,
        );

      await expect(fetchWrapper('/api/test')).rejects.toMatchObject({
        code: 'msg',
      });
    });

    it('throws ApiError with UNKNOWN_ERROR when body is unparseable', async () => {
      const response = {
        ok: false,
        status: 400,
        json: jest.fn().mockRejectedValue(new SyntaxError('Invalid JSON')),
      };
      jest
        .spyOn(global, 'fetch')
        .mockResolvedValue(response as unknown as Response);

      await expect(fetchWrapper('/api/test')).rejects.toMatchObject({
        code: API_ERROR_CODES.UNKNOWN_ERROR,
      });
    });

    it('throws ApiError with correct HTTP status', async () => {
      jest.spyOn(global, 'fetch').mockResolvedValue(
        mockFetchResponse(422, {
          code: 'UNPROCESSABLE',
        }) as unknown as Response,
      );

      await expect(fetchWrapper('/api/test')).rejects.toMatchObject({
        status: 422,
      });
    });
  });

  describe('timeout / abort / network errors', () => {
    it('throws ApiError with REQUEST_TIMEOUT on TimeoutError', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockRejectedValue(new DOMException('', 'TimeoutError'));

      await expect(fetchWrapper('/api/test')).rejects.toMatchObject({
        code: API_ERROR_CODES.REQUEST_TIMEOUT,
      });
    });

    it('throws ApiError with REQUEST_ABORTED on AbortError', async () => {
      jest
        .spyOn(global, 'fetch')
        .mockRejectedValue(new DOMException('', 'AbortError'));

      await expect(fetchWrapper('/api/test')).rejects.toMatchObject({
        code: API_ERROR_CODES.REQUEST_ABORTED,
      });
    });

    it('throws ApiError with UNKNOWN_ERROR on generic network error', async () => {
      jest.spyOn(global, 'fetch').mockRejectedValue(new Error('network fail'));

      await expect(fetchWrapper('/api/test')).rejects.toMatchObject({
        code: API_ERROR_CODES.UNKNOWN_ERROR,
      });
    });
  });
});
