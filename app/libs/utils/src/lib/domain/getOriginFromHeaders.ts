import { getHostFromHeaders } from './getHostFromHeaders';

export const getOriginFromHeaders = (headers: Headers): string => {
  const host = getHostFromHeaders(headers);
  const proto =
    headers.get('x-forwarded-proto') ||
    (host.includes('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
};
