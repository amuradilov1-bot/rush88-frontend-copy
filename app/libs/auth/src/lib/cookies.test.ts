import { createCookieConfig } from './cookies';

describe('createCookieConfig', () => {
  it('uses __Secure- prefix and domain for production hostname', () => {
    const config = createCookieConfig('account.rush88.com');

    expect(config.sessionToken?.name).toBe('__Secure-authjs.session-token');
    expect(config.callbackUrl?.name).toBe('__Secure-authjs.callback-url');
    expect(config.csrfToken?.name).toBe('__Secure-authjs.csrf-token');

    expect(config.sessionToken?.options).toMatchObject({
      httpOnly: true,
      sameSite: 'lax',
      secure: true,
      domain: expect.any(String),
    });
  });

  it('uses no prefix and no domain for localhost', () => {
    const config = createCookieConfig('localhost:3000');

    expect(config.sessionToken?.name).toBe('authjs.session-token');
    expect(config.callbackUrl?.name).toBe('authjs.callback-url');
    expect(config.csrfToken?.name).toBe('authjs.csrf-token');

    expect(config.sessionToken?.options).toMatchObject({
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      domain: undefined,
    });
  });

  it('sets httpOnly false on csrfToken', () => {
    const config = createCookieConfig('account.rush88.com');
    expect(config.csrfToken?.options?.httpOnly).toBe(false);
  });
});
