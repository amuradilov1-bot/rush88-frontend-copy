import { convertCryptoToFiat } from './convertCryptoToFiat';

describe('convertCryptoToFiat', () => {
  it('converts BNB balance to EUR using mock rate', () => {
    const result = convertCryptoToFiat('BNB', 1, 'EUR');
    expect(typeof result).toBe('number');
    expect(result).toBeGreaterThan(0);
  });

  it('converts BNB balance to USD using mock rate', () => {
    const result = convertCryptoToFiat('BNB', 1, 'USD');
    expect(typeof result).toBe('number');
    expect(result).toBeGreaterThan(0);
  });

  it('scales result proportionally with balance', () => {
    const single = convertCryptoToFiat('BNB', 1, 'EUR') as number;
    const double = convertCryptoToFiat('BNB', 2, 'EUR') as number;
    expect(double).toBeCloseTo(single * 2);
  });

  it('returns null for unknown currency', () => {
    const result = convertCryptoToFiat('UNKNOWN_XYZ', 100, 'EUR');
    expect(result).toBeNull();
  });

  it('returns null for unsupported fiat currency', () => {
    const result = convertCryptoToFiat('BNB', 100, 'GBP' as 'EUR');
    expect(result).toBeNull();
  });

  it('returns 0 when balance is 0', () => {
    const result = convertCryptoToFiat('BNB', 0, 'EUR');
    expect(result).toBe(0);
  });
});
