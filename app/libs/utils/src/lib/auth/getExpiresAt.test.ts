import { getExpiresAt } from './getExpiresAt';

describe('getExpiresAt', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-02-13T10:00:00.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns current timestamp plus provided seconds', () => {
    const base = new Date('2026-02-13T10:00:00.000Z').getTime();
    expect(getExpiresAt(3600)).toBe(base + 3600 * 1000);
  });

  it('returns current timestamp when seconds is zero', () => {
    const base = new Date('2026-02-13T10:00:00.000Z').getTime();
    expect(getExpiresAt(0)).toBe(base);
  });

  it('supports custom millisecond multiplier', () => {
    const base = new Date('2026-02-13T10:00:00.000Z').getTime();
    expect(getExpiresAt(3600, { multiplierMs: 1 })).toBe(base + 3600);
  });
});
