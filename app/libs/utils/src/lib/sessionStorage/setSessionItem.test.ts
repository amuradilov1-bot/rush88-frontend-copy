import { setSessionItem } from './setSessionItem';

describe('setSessionItem', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('should store a string value', () => {
    setSessionItem('testKey', 'testValue');
    expect(sessionStorage.getItem('testKey')).toBe('"testValue"');
  });

  it('should store an object value', () => {
    const obj = { name: 'test', value: 123 };
    setSessionItem('testKey', obj);
    expect(sessionStorage.getItem('testKey')).toBe(JSON.stringify(obj));
  });

  it('should store a number value', () => {
    setSessionItem('testKey', 42);
    expect(sessionStorage.getItem('testKey')).toBe('42');
  });

  it('should store null value', () => {
    setSessionItem('testKey', null);
    expect(sessionStorage.getItem('testKey')).toBe('null');
  });

  it('should overwrite existing value', () => {
    setSessionItem('testKey', 'first');
    setSessionItem('testKey', 'second');
    expect(sessionStorage.getItem('testKey')).toBe('"second"');
  });
});
