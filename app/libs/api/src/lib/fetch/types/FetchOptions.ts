export type FetchOptions = Omit<RequestInit, 'body'> & {
  body?: Record<string, unknown>;
  timeout?: number;
};
