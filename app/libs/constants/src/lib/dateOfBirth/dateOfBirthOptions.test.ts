import {
  DATE_OF_BIRTH_DAY_OPTIONS,
  DATE_OF_BIRTH_MONTH_OPTIONS,
  getDateOfBirthYearOptions,
} from './dateOfBirthOptions';

describe('dateOfBirthOptions', () => {
  describe('DATE_OF_BIRTH_DAY_OPTIONS', () => {
    it('should have 31 entries', () => {
      expect(DATE_OF_BIRTH_DAY_OPTIONS).toHaveLength(31);
    });

    it('should have label and value from 1 to 31', () => {
      DATE_OF_BIRTH_DAY_OPTIONS.forEach((opt, i) => {
        const n = i + 1;
        expect(opt.value).toBe(String(n));
        expect(opt.label).toBe(String(n));
      });
    });
  });

  describe('DATE_OF_BIRTH_MONTH_OPTIONS', () => {
    it('should have 12 entries', () => {
      expect(DATE_OF_BIRTH_MONTH_OPTIONS).toHaveLength(12);
    });

    it('should have value as zero-padded month index 01-12', () => {
      DATE_OF_BIRTH_MONTH_OPTIONS.forEach((opt, i) => {
        expect(opt.value).toBe(String(i + 1).padStart(2, '0'));
        expect(opt.label).toBeDefined();
        expect(typeof opt.label).toBe('string');
      });
    });
  });

  describe('getDateOfBirthYearOptions', () => {
    it('should return array of options with default range', () => {
      const options = getDateOfBirthYearOptions();
      expect(Array.isArray(options)).toBe(true);
      expect(options.length).toBe(100);
    });

    it('should return options for given currentYear and range', () => {
      const options = getDateOfBirthYearOptions(2000, 5);
      expect(options).toHaveLength(5);
      expect(options.map(o => o.value)).toEqual([
        '2000',
        '1999',
        '1998',
        '1997',
        '1996',
      ]);
      options.forEach(opt => {
        expect(opt.label).toBe(opt.value);
      });
    });

    it('should use single year when range is 1', () => {
      const options = getDateOfBirthYearOptions(1990, 1);
      expect(options).toHaveLength(1);
      expect(options[0].value).toBe('1990');
      expect(options[0].label).toBe('1990');
    });
  });
});
