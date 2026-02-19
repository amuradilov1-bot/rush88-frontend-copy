import { getSessionItem } from './getSessionItem';

describe('getSessionItem', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('should retrieve a string value', () => {
    sessionStorage.setItem('testKey', '"testValue"');
    expect(getSessionItem<string>('testKey')).toBe('testValue');
  });

  it('should retrieve an object value', () => {
    const obj = { name: 'test', value: 123 };
    sessionStorage.setItem('testKey', JSON.stringify(obj));
    expect(getSessionItem<typeof obj>('testKey')).toEqual(obj);
  });

  it('should retrieve a number value', () => {
    sessionStorage.setItem('testKey', '42');
    expect(getSessionItem<number>('testKey')).toBe(42);
  });

  it('should return null for non-existent key', () => {
    expect(getSessionItem('nonExistent')).toBeNull();
  });

  it('should return null for invalid JSON', () => {
    sessionStorage.setItem('testKey', 'invalid{json');
    expect(getSessionItem('testKey')).toBeNull();
  });
});
