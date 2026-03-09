import { canDeactivateCurrency } from './canDeactivateCurrency';
import {
  ActiveCurrencyMock,
  CannotDeactivateReason,
} from '@/libs/wallet/shared/types';

const baseCurrency: ActiveCurrencyMock = {
  id: 'test',
  name: 'TEST',
  icon: '🔵',
  balance: 0,
  group: 'money',
  isDefault: false,
  hasPendingTransactions: false,
  isLockedByCompliance: false,
  hasActiveWagering: false,
};

describe('canDeactivateCurrency', () => {
  it('returns allowed: false with reason balance when balance > 0', () => {
    const result = canDeactivateCurrency({ ...baseCurrency, balance: 100 });
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.balance,
    });
  });

  it('returns allowed: false with reason pending when hasPendingTransactions', () => {
    const result = canDeactivateCurrency({
      ...baseCurrency,
      hasPendingTransactions: true,
    });
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.pending,
    });
  });

  it('prioritizes balance over pending when both present', () => {
    const result = canDeactivateCurrency({
      ...baseCurrency,
      balance: 50,
      hasPendingTransactions: true,
    });
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.balance,
    });
  });

  it('returns allowed: false with reason default-only when isDefault and no other active currencies', () => {
    const result = canDeactivateCurrency(
      { ...baseCurrency, isDefault: true },
      [],
    );
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.defaultOnly,
    });
  });

  it('returns allowed: false with reason default-has-others when isDefault and other actives exist', () => {
    const others: ActiveCurrencyMock[] = [
      { ...baseCurrency, id: 'other1', name: 'OTHER' },
    ];
    const result = canDeactivateCurrency(
      { ...baseCurrency, isDefault: true },
      others,
    );
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.defaultHasOthers,
    });
  });

  it('returns allowed: true when balance 0, no pending, not locked, not default', () => {
    const result = canDeactivateCurrency(baseCurrency);
    expect(result).toEqual({
      canDeactivate: true,
      cannotDeactivateReason: undefined,
    });
  });

  it('prioritizes balance over default-has-others when isDefault and balance > 0', () => {
    const others: ActiveCurrencyMock[] = [
      { ...baseCurrency, id: 'other1', name: 'OTHER' },
    ];
    const result = canDeactivateCurrency(
      { ...baseCurrency, isDefault: true, balance: 100 },
      others,
    );
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.balance,
    });
  });

  it('prioritizes pending over default-has-others when isDefault and hasPendingTransactions', () => {
    const others: ActiveCurrencyMock[] = [
      { ...baseCurrency, id: 'other1', name: 'OTHER' },
    ];
    const result = canDeactivateCurrency(
      { ...baseCurrency, isDefault: true, hasPendingTransactions: true },
      others,
    );
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.pending,
    });
  });

  it('prioritizes compliance over default-has-others when isDefault and isLockedByCompliance', () => {
    const others: ActiveCurrencyMock[] = [
      { ...baseCurrency, id: 'other1', name: 'OTHER' },
    ];
    const result = canDeactivateCurrency(
      { ...baseCurrency, isDefault: true, isLockedByCompliance: true },
      others,
    );
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.compliance,
    });
  });

  it('returns allowed: true for non-default currency with zero balance, no pending', () => {
    const result = canDeactivateCurrency(
      { ...baseCurrency, isDefault: false },
      [{ ...baseCurrency, id: 'other1' }],
    );
    expect(result).toEqual({
      canDeactivate: true,
      cannotDeactivateReason: undefined,
    });
  });

  it('returns allowed: false with reason compliance when isLockedByCompliance', () => {
    const result = canDeactivateCurrency({
      ...baseCurrency,
      isLockedByCompliance: true,
    });
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.compliance,
    });
  });

  it('returns allowed: false with reason wagering when hasActiveWagering', () => {
    const result = canDeactivateCurrency({
      ...baseCurrency,
      hasActiveWagering: true,
    });
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.wagering,
    });
  });

  it('prioritizes wagering over default checks when isDefault and hasActiveWagering', () => {
    const others: ActiveCurrencyMock[] = [
      { ...baseCurrency, id: 'other1', name: 'OTHER' },
    ];
    const result = canDeactivateCurrency(
      { ...baseCurrency, isDefault: true, hasActiveWagering: true },
      others,
    );
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.wagering,
    });
  });

  it('prioritizes balance over wagering when balance > 0 and hasActiveWagering', () => {
    const result = canDeactivateCurrency({
      ...baseCurrency,
      balance: 100,
      hasActiveWagering: true,
    });
    expect(result).toEqual({
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.balance,
    });
  });
});
