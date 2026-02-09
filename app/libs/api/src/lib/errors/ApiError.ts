export type ApiErrorDebug = {
  exception?: string;
  file?: string;
  line?: number;
  trace?: string[];
};

export type ApiErrorResponse = {
  message?: string;
  type?: string;
  code?: string;
  debug?: ApiErrorDebug;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public code: string,
    public status: number,
    public response?: ApiErrorResponse,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
