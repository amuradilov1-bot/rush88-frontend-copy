import { getOriginFromHeaders } from './getOriginFromHeaders';

describe('getOriginFromHeaders', () => {
  it('prefers x-forwarded host and proto', () => {
    const requestHeaders = new Headers({
      'x-forwarded-host': 'proxy.rush88.com',
      host: 'app.rush88.com',
      'x-forwarded-proto': 'https',
    });

    expect(getOriginFromHeaders(requestHeaders)).toBe(
      'https://proxy.rush88.com',
    );
  });

  it('uses https for non-localhost host without forwarded proto', () => {
    const requestHeaders = new Headers({
      host: 'app.rush88.com',
    });

    expect(getOriginFromHeaders(requestHeaders)).toBe('https://app.rush88.com');
  });

  it('uses http for localhost fallback when host headers are missing', () => {
    const requestHeaders = new Headers();

    expect(getOriginFromHeaders(requestHeaders)).toBe('http://localhost');
  });
});
