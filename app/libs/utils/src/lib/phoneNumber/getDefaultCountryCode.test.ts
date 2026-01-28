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

    expect(getDefaultCountryCode()).toBe('US');
  });

  it('should return empty string when navigator is undefined (SSR)', () => {
    Object.defineProperty(global, 'navigator', {
      value: undefined,
      configurable: true,
    });

    expect(getDefaultCountryCode()).toBe('');
  });

  it('should return empty string when locale has no hyphen', () => {
    Object.defineProperty(global, 'navigator', {
      value: { language: 'en' },
      configurable: true,
    });

    expect(getDefaultCountryCode()).toBe('');
  });

  it('should convert lowercase country code to uppercase', () => {
    Object.defineProperty(global, 'navigator', {
      value: { language: 'en-us' },
      configurable: true,
    });

    expect(getDefaultCountryCode()).toBe('US');
  });

  it('should return empty string when navigator.language is empty', () => {
    Object.defineProperty(global, 'navigator', {
      value: { language: '' },
      configurable: true,
    });

    expect(getDefaultCountryCode()).toBe('');
  });
});
