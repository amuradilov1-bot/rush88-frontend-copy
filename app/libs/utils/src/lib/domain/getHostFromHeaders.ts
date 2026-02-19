export function getHostFromHeaders(headers: Headers): string {
  return headers.get('x-forwarded-host') || headers.get('host') || 'localhost';
}
