import { getDefaultCountryCode } from './getDefaultCountryCode';

describe('getDefaultCountryCode', () => {
  afterEach(() => {
    Object.defineProperty(global, 'navigator', {
      value: undefined,
      configurable: true,
    });
  });

  it('should return country code from "en-US" locale', () => {
    Object.defineProperty(global, 'navigator', {
      value: { language: 'en-US' },
      configurable: true,
    });

    expect(getDefaultCountryCode()).toBe('EN');
  });

  it('should return EN when navigator is undefined (SSR)', () => {
    Object.defineProperty(global, 'navigator', {
      value: undefined,
      configurable: true,
    });

    expect(getDefaultCountryCode()).toBe('EN');
  });

  it('should return uppercased language when locale has no hyphen', () => {
    Object.defineProperty(global, 'navigator', {
      value: { language: 'en' },
      configurable: true,
    });

    expect(getDefaultCountryCode()).toBe('EN');
  });

  it('should convert lowercase country code to uppercase', () => {
    Object.defineProperty(global, 'navigator', {
      value: { language: 'en-us' },
      configurable: true,
    });

    expect(getDefaultCountryCode()).toBe('EN');
  });

  it('should return empty string when navigator.language is empty', () => {
    Object.defineProperty(global, 'navigator', {
      value: { language: '' },
      configurable: true,
    });

    expect(getDefaultCountryCode()).toBe('');
  });

  it('returns country code from locale param', () => {
    expect(getDefaultCountryCode('fr-FR')).toBe('FR');
  });

  it('locale param takes priority over navigator.language', () => {
    Object.defineProperty(global, 'navigator', {
      value: { language: 'en-US' },
      configurable: true,
    });
    expect(getDefaultCountryCode('fr-FR')).toBe('FR');
  });

  it('falls back to en when no locale param and navigator missing', () => {
    // navigator already undefined in SSR mock (afterEach sets it to undefined)
    expect(getDefaultCountryCode()).toBe('EN');
  });
});
