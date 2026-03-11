import {
  ActiveCurrency,
  CanDeactivateResult,
  CannotDeactivateReason,
} from '@/libs/wallet/shared/types';

export const canDeactivateCurrency = (
  currency: ActiveCurrency,
  otherActiveCurrencies: ActiveCurrency[] = [],
): CanDeactivateResult => {
  if (currency.balance > 0)
    return {
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.balance,
    };
  if (currency.hasPendingTransactions)
    return {
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.pending,
    };
  if (currency.isLockedByCompliance)
    return {
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.compliance,
    };
  if (currency.hasActiveWagering)
    return {
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.wagering,
    };
  if (currency.isDefault) {
    if (otherActiveCurrencies.length === 0)
      return {
        canDeactivate: false,
        cannotDeactivateReason: CannotDeactivateReason.defaultOnly,
      };
    return {
      canDeactivate: false,
      cannotDeactivateReason: CannotDeactivateReason.defaultHasOthers,
    };
  }
  return { canDeactivate: true, cannotDeactivateReason: undefined };
};
