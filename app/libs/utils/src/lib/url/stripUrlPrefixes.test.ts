import { stripUrlPrefixes } from './stripUrlPrefixes';

describe('stripUrlPrefixes', () => {
  it('strips the specified number of leading path segments', () => {
    expect(stripUrlPrefixes('/account/login', 1)).toBe('/login');
    expect(stripUrlPrefixes('/foo/bar/baz', 2)).toBe('/baz');
  });

  it('returns a normalized path when count is zero', () => {
    expect(stripUrlPrefixes('/account/login', 0)).toBe('/account/login');
    expect(stripUrlPrefixes('///account//login///', 0)).toBe('/account/login');
  });

  it('returns root when count removes all segments or exceeds segment length', () => {
    expect(stripUrlPrefixes('/account/login', 2)).toBe('/');
    expect(stripUrlPrefixes('/account/login', 5)).toBe('/');
    expect(stripUrlPrefixes('/', 1)).toBe('/');
    expect(stripUrlPrefixes('', 1)).toBe('/');
  });

  it('keeps current negative-count slice semantics', () => {
    expect(stripUrlPrefixes('/account/login', -1)).toBe('/login');
    expect(stripUrlPrefixes('/a/b/c', -2)).toBe('/b/c');
  });

  it('preserves query and hash as part of the remaining segment', () => {
    expect(stripUrlPrefixes('/account/login?redirect=%2Fhome#top', 1)).toBe(
      '/login?redirect=%2Fhome#top',
    );
  });
});
