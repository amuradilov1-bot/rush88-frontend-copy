import { getDomainWithoutSubdomain } from './getDomainWithoutSubdomain';

describe('getDomainWithoutSubdomain', () => {
  it('extracts base domain from subdomain', () => {
    expect(getDomainWithoutSubdomain('app.rush88.com')).toBe('.rush88.com');
    expect(getDomainWithoutSubdomain('auth.rush88.com')).toBe('.rush88.com');
  });

  it('returns undefined for localhost', () => {
    expect(getDomainWithoutSubdomain('localhost')).toBeUndefined();
    expect(getDomainWithoutSubdomain('localhost:3000')).toBeUndefined();
  });

  it('returns undefined for single-part hostnames', () => {
    expect(getDomainWithoutSubdomain('myapp')).toBeUndefined();
  });

  it('strips port before processing', () => {
    expect(getDomainWithoutSubdomain('app.rush88.com:3000')).toBe(
      '.rush88.com',
    );
  });
});
