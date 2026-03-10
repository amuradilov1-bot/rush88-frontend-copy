export const getHostFromHeaders = (headers: Headers): string =>
  headers.get('x-forwarded-host') || headers.get('host') || 'localhost';
