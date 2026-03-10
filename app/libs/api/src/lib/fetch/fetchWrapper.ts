import {
  ApiErrorResponse,
  ApiError,
  API_ERROR_CODES,
  isApiError,
} from '../errors';
import { FetchOptions } from './types';

type ExtractedError = {
  code: string;
  response?: ApiErrorResponse;
};

const extractErrorResponse = async (
  response: Response,
): Promise<ExtractedError> => {
  try {
    const data = await response.json();
    const errorResponse: ApiErrorResponse = {
      message: data?.message,
      type: data?.type,
      code: data?.code,
      debug: data?.debug,
    };

    let code = API_ERROR_CODES.UNKNOWN_ERROR;
    if (data?.code && typeof data.code === 'string') code = data.code;
    else if (data?.error && typeof data.error === 'string') code = data.error;
    else if (data?.message && typeof data.message === 'string')
      code = data.message;

    return { code, response: errorResponse };
  } catch {
    return { code: API_ERROR_CODES.UNKNOWN_ERROR };
  }
};

// TODO: Replace with proper logging system
const logError = (url: string, status: number, error: ExtractedError): void => {
  console.log('[API Error]', {
    url,
    status,
    code: error.code,
    message: error.response?.message,
    type: error.response?.type,
    debug: error.response?.debug,
  });
};

const DEFAULT_TIMEOUT_15_SECONDS = 15_000;

export const fetchWrapper = async <T>(
  url: string,
  options: FetchOptions = {},
): Promise<T> => {
  const {
    method = 'GET',
    headers = {},
    body,
    timeout = DEFAULT_TIMEOUT_15_SECONDS,
  } = options;

  try {
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeout),
    });

    if (!response.ok) {
      const error = await extractErrorResponse(response);
      throw new ApiError(
        error.response?.message || error.code,
        error.code,
        response.status,
        error.response,
      );
    }

    return await response.json();
  } catch (error) {
    if (isApiError(error)) {
      logError(url, error.status, error);
      throw error;
    } else if (error instanceof DOMException && error.name === 'TimeoutError') {
      logError(url, 0, { code: API_ERROR_CODES.REQUEST_TIMEOUT });
      throw new ApiError(
        'Request timed out',
        API_ERROR_CODES.REQUEST_TIMEOUT,
        0,
      );
    } else if (error instanceof DOMException && error.name === 'AbortError') {
      logError(url, 0, { code: API_ERROR_CODES.REQUEST_ABORTED });
      throw new ApiError(
        'Request aborted by user action',
        API_ERROR_CODES.REQUEST_ABORTED,
        0,
      );
    } else {
      logError(url, 0, {
        code: API_ERROR_CODES.UNKNOWN_ERROR,
        response: {
          message: error instanceof Error ? error.message : String(error),
        },
      });
      throw new ApiError(
        'An unknown error occurred',
        API_ERROR_CODES.UNKNOWN_ERROR,
        0,
      );
    }
  }
};
