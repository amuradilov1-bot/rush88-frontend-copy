import type { TFunction } from 'i18next';
import { getGenderOptions } from './genderOptions';

describe('getGenderOptions', () => {
  it('should return two options', () => {
    const t = ((key: string) => key) as unknown as TFunction<string>;
    const options = getGenderOptions(t);
    expect(options).toHaveLength(2);
  });

  it('should call t with "male" and "female" for labels', () => {
    const t = jest.fn((key: string) => key);
    getGenderOptions(t as unknown as TFunction<string>);
    expect(t).toHaveBeenCalledWith('male');
    expect(t).toHaveBeenCalledWith('female');
  });

  it('should return options with value "male" and "female"', () => {
    const t = ((key: string) => key) as unknown as TFunction<string>;
    const options = getGenderOptions(t);
    const values = options.map(o => o.value);
    expect(values).toContain('male');
    expect(values).toContain('female');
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
