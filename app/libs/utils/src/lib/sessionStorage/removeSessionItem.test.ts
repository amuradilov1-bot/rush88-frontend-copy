import { removeSessionItem } from './removeSessionItem';

describe('removeSessionItem', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('should remove an existing item', () => {
    sessionStorage.setItem('testKey', '"testValue"');
    removeSessionItem('testKey');
    expect(sessionStorage.getItem('testKey')).toBeNull();
  });

  it('should not throw when removing non-existent key', () => {
    expect(() => removeSessionItem('nonExistent')).not.toThrow();
  });
});
