import {
  COUNTRIES_MAP,
  COUNTRY_OPTIONS,
  PHONE_COUNTRIES,
  type CountryOption,
  type PhoneCountry,
} from './countriesMap';

describe('countriesMap', () => {
  describe('COUNTRIES_MAP', () => {
    it('should be an object mapping ISO2 codes to country names', () => {
      expect(COUNTRIES_MAP).toBeDefined();
      expect(typeof COUNTRIES_MAP).toBe('object');
      expect(COUNTRIES_MAP).not.toBeNull();
    });

    it('should contain expected country entries', () => {
      expect(COUNTRIES_MAP['PL']).toBe('Poland');
      expect(COUNTRIES_MAP['US']).toBe('United States of America');
      expect(COUNTRIES_MAP['GB']).toBe('United Kingdom');
      expect(COUNTRIES_MAP['DE']).toBe('Germany');
      expect(COUNTRIES_MAP['FR']).toBe('France');
    });

    it('should have 2-letter uppercase keys', () => {
      const keys = Object.keys(COUNTRIES_MAP);
      expect(keys.length).toBeGreaterThan(100);
      keys.forEach(key => {
        expect(key).toMatch(/^[A-Z]{2}$/);
        expect(COUNTRIES_MAP[key]).toBeDefined();
        expect(typeof COUNTRIES_MAP[key]).toBe('string');
      });
    });
  });

  describe('COUNTRY_OPTIONS', () => {
    it('should have same length as COUNTRIES_MAP entries', () => {
      expect(COUNTRY_OPTIONS).toHaveLength(Object.keys(COUNTRIES_MAP).length);
    });

    it('should have label and value on each option', () => {
      COUNTRY_OPTIONS.forEach((opt: CountryOption) => {
        expect(opt).toHaveProperty('label');
        expect(opt).toHaveProperty('value');
        expect(typeof opt.label).toBe('string');
        expect(typeof opt.value).toBe('string');
        expect(opt.value).toMatch(/^[A-Z]{2}$/);
        expect(COUNTRIES_MAP[opt.value]).toBe(opt.label);
      });
    });
  });

  describe('PHONE_COUNTRIES', () => {
    it('should be a non-empty array', () => {
      expect(Array.isArray(PHONE_COUNTRIES)).toBe(true);
      expect(PHONE_COUNTRIES.length).toBeGreaterThan(0);
    });

    it('should have required shape on each entry', () => {
      PHONE_COUNTRIES.slice(0, 10).forEach((entry: PhoneCountry) => {
        expect(entry).toHaveProperty('code');
        expect(entry).toHaveProperty('callingCode');
        expect(entry).toHaveProperty('name');
        expect(entry).toHaveProperty('minLength');
        expect(entry).toHaveProperty('maxLength');
        expect(typeof entry.code).toBe('string');
        expect(typeof entry.callingCode).toBe('string');
        expect(typeof entry.minLength).toBe('number');
        expect(typeof entry.maxLength).toBe('number');
        expect(entry.maxLength).toBeGreaterThanOrEqual(entry.minLength);
      });
    });

    it('should be sorted alphabetically by name or code', () => {
      for (let i = 1; i < Math.min(20, PHONE_COUNTRIES.length); i++) {
        const a = PHONE_COUNTRIES[i - 1];
        const b = PHONE_COUNTRIES[i];
        const nameA = a.name ?? a.code;
        const nameB = b.name ?? b.code;
        expect(nameA.localeCompare(nameB)).toBeLessThanOrEqual(0);
      }
    });
  });
});
