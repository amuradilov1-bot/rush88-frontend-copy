import { getHostFromHeaders } from './getHostFromHeaders';

describe('getHostFromHeaders', () => {
  it('uses x-forwarded-host when present', () => {
    const requestHeaders = new Headers({
      'x-forwarded-host': 'proxy.rush88.com',
      host: 'app.rush88.com',
    });

    expect(getHostFromHeaders(requestHeaders)).toBe('proxy.rush88.com');
  });

  it('falls back to host when x-forwarded-host is missing', () => {
    const requestHeaders = new Headers({
      host: 'app.rush88.com',
    });

    expect(getHostFromHeaders(requestHeaders)).toBe('app.rush88.com');
  });

  it('falls back to localhost when no host headers exist', () => {
    const requestHeaders = new Headers();

    expect(getHostFromHeaders(requestHeaders)).toBe('localhost');
  });
});
