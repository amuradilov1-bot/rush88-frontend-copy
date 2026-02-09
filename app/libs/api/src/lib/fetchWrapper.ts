import { ApiErrorResponse, ApiError, UNKNOWN_ERROR } from './errors';

type FetchOptions = Omit<RequestInit, 'body'> & {
  body?: Record<string, unknown>;
};

type ExtractedError = {
  code: string;
  response?: ApiErrorResponse;
};

async function extractErrorResponse(
  response: Response,
): Promise<ExtractedError> {
  try {
    const data = await response.json();
    const errorResponse: ApiErrorResponse = {
      message: data?.message,
      type: data?.type,
      code: data?.code,
      debug: data?.debug,
    };

    let code = UNKNOWN_ERROR;
    if (data?.code && typeof data.code === 'string') code = data.code;
    else if (data?.error && typeof data.error === 'string') code = data.error;
    else if (data?.message && typeof data.message === 'string')
      code = data.message;

    return { code, response: errorResponse };
  } catch {
    return { code: UNKNOWN_ERROR };
  }
}

// TODO: Replace with proper logging system
function logError(url: string, status: number, error: ExtractedError): void {
  console.log('[API Error]', {
    url,
    status,
    code: error.code,
    message: error.response?.message,
    type: error.response?.type,
    debug: error.response?.debug,
  });
}

export async function fetchWrapper<T>(
  url: string,
  options: FetchOptions = {},
): Promise<T> {
  const { method = 'GET', headers = {}, body } = options;

  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await extractErrorResponse(response);
    logError(url, response.status, error);
    throw new ApiError(
      error.response?.message || error.code,
      error.code,
      response.status,
      error.response,
    );
  }

  return await response.json();
}
