import type { TFunction } from 'i18next';
import { getGenderOptions } from './genderOptions';

describe('getGenderOptions', () => {
  it('should return three options', () => {
    const t = ((key: string) => key) as unknown as TFunction<string>;
    const options = getGenderOptions(t);
    expect(options).toHaveLength(3);
  });

  it('should call t with "male", "female" and "other" for labels', () => {
    const t = jest.fn((key: string) => key);
    getGenderOptions(t as unknown as TFunction<string>);
    expect(t).toHaveBeenCalledWith('male');
    expect(t).toHaveBeenCalledWith('female');
    expect(t).toHaveBeenCalledWith('other');
  });

  it('should return options with value "Male", "Female" and "Other"', () => {
    const t = ((key: string) => key) as unknown as TFunction<string>;
    const options = getGenderOptions(t);
    const values = options.map(o => o.value);
    expect(values).toContain('Male');
    expect(values).toContain('Female');
    expect(values).toContain('Other');
  });

  it('should return options with label and value on each', () => {
    const t = ((key: string) => key) as unknown as TFunction<string>;
    const options = getGenderOptions(t);
    options.forEach(opt => {
      expect(opt).toHaveProperty('label');
      expect(opt).toHaveProperty('value');
      expect(typeof opt.label).toBe('string');
      expect(typeof opt.value).toBe('string');
    });
  });
});
