import { withMinDuration } from './withMinDuration';

describe('withMinDuration', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('waits for min duration when fn resolves earlier', async () => {
    const promise = withMinDuration(async () => 'ok', 1000);

    let settled = false;
    promise.finally(() => {
      settled = true;
    });

    await Promise.resolve();
    expect(settled).toBe(false);

    jest.advanceTimersByTime(999);
    await Promise.resolve();
    expect(settled).toBe(false);

    jest.advanceTimersByTime(1);
    await expect(promise).resolves.toBe('ok');
  });

  it('resolves after fn when fn takes longer than min duration', async () => {
    let resolveFn: ((value: string) => void) | undefined;
    const fnPromise = new Promise<string>(resolve => {
      resolveFn = resolve;
    });

    const promise = withMinDuration(() => fnPromise, 100);

    let settled = false;
    promise.finally(() => {
      settled = true;
    });

    jest.advanceTimersByTime(100);
    await Promise.resolve();
    expect(settled).toBe(false);

    resolveFn?.('done');
    await expect(promise).resolves.toBe('done');
  });

  it('uses 1000ms as the default min duration', async () => {
    const promise = withMinDuration(async () => 'default');

    let settled = false;
    promise.finally(() => {
      settled = true;
    });

    jest.advanceTimersByTime(999);
    await Promise.resolve();
    expect(settled).toBe(false);

    jest.advanceTimersByTime(1);
    await expect(promise).resolves.toBe('default');
  });

  it('rejects immediately when fn rejects', async () => {
    const error = new Error('boom');

    const promise = withMinDuration(async () => Promise.reject(error), 1000);

    await expect(promise).rejects.toThrow('boom');
  });

  it.each([
    { label: '0', value: 0 },
    { label: 'negative', value: -10 },
    { label: 'NaN', value: Number.NaN },
  ])('treats $label minMs like immediate timeout', async ({ value }) => {
    const promise = withMinDuration(async () => 'edge', value);

    let settled = false;
    promise.finally(() => {
      settled = true;
    });

    await Promise.resolve();
    expect(settled).toBe(false);

    jest.advanceTimersByTime(0);
    await expect(promise).resolves.toBe('edge');
  });
});
